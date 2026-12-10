/**
 * AGENTE DE CORREOS — IA de Desahogo / Neuro Cian
 * Corre GRATIS en Google Apps Script, desde la cuenta iadesahogo@gmail.com.
 * Recibe las solicitudes del formulario de la página, envía las guías en PDF
 * por correo de forma automática y guarda un registro en una hoja de Google.
 */

// ====== CONFIGURACIÓN (solo cambia esto si hace falta) ======
var BASE = 'https://ia-desahogo.vercel.app/';   // dirección de tu página
var NOMBRE_REMITENTE = 'IA de Desahogo · Neuro Cian';
var LIMITE_DIARIO = 90;                          // Gmail gratis permite ~100 correos al día

var GUIAS = {
  ansiedad:  { es: 'Ansiedad',       en: 'Anxiety',          archivo: 'guia-ansiedad.pdf' },
  depresion: { es: 'Depresión',      en: 'Depression',       archivo: 'guia-depresion.pdf' },
  ideas:     { es: 'Ideas suicidas', en: 'Suicidal thoughts',archivo: 'guia-ideas-suicidas.pdf' },
  duelo:     { es: 'Duelo',          en: 'Grief',            archivo: 'guia-duelo.pdf' }
};

// ====== RECIBE LA SOLICITUD DE LA PÁGINA ======
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    return json_(procesar_(d));
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Para probar en el navegador: abre la URL /exec y debe decir "activo"
function doGet() { return json_({ ok: true, estado: 'activo' }); }

function procesar_(d) {
  if (d.website) return { ok: true };                       // trampa anti-spam (campo oculto)
  var email = String(d.email || '').trim().toLowerCase();
  var nombre = String(d.name || '').trim().replace(/[<>\r\n]/g, '').slice(0, 60);
  var lang = ['es', 'en', 'zh', 'ar', 'hi', 'ru'].indexOf(d.lang) >= 0 ? d.lang : 'es';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) return { ok: false, error: 'email' };
  if (d.consent !== true) return { ok: false, error: 'consent' };
  var ids = (Array.isArray(d.guides) ? d.guides : []).filter(function (g, i, a) { return GUIAS[g] && a.indexOf(g) === i; });
  if (!ids.length) return { ok: false, error: 'guides' };

  // No repetir la misma guía al mismo correo en 24 h (así un reintento no duplica el envío)
  var cache = CacheService.getScriptCache();
  var nuevos = ids.filter(function (g) { return !cache.get(clave_(email, g)); });
  if (!nuevos.length) return { ok: true, repetido: true };

  if (restante_() < nuevos.length) return { ok: false, error: 'limit' };

  var adjuntos = [];
  for (var i = 0; i < nuevos.length; i++) {
    var r = UrlFetchApp.fetch(BASE + GUIAS[nuevos[i]].archivo, { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) { registrar_(email, nuevos, lang, 'ERROR archivo ' + nuevos[i]); return { ok: false, error: 'file' }; }
    adjuntos.push(r.getBlob().setName(GUIAS[nuevos[i]].archivo.split('/').pop()));
  }

  var msg = armar_(nombre, nuevos, lang);
  GmailApp.sendEmail(email, msg.asunto, msg.texto, {
    htmlBody: msg.html, attachments: adjuntos, name: NOMBRE_REMITENTE, replyTo: 'iadesahogo@gmail.com'
  });
  nuevos.forEach(function (g) { cache.put(clave_(email, g), '1', 21600); }); // máx. de CacheService = 6 h
  registrar_(email, nuevos, lang, 'ENVIADO');
  return { ok: true };
}

function clave_(email, g) { return 'k:' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, email + '|' + g)); }
function restante_() { return Math.min(MailApp.getRemainingDailyQuota(), LIMITE_DIARIO); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function esc_(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

// ====== TEXTO DEL CORREO ======
function armar_(nombre, ids, lang) {
  var es = lang === 'es';
  var nom = nombre ? esc_(nombre) : '';
  var lista = ids.map(function (g) { return GUIAS[g][es ? 'es' : 'en']; });
  var crisis = ids.indexOf('ideas') >= 0;
  var T = es ? {
    asunto: 'Tus guías de IA de Desahogo: ' + lista.join(', '),
    hola: nom ? 'Hola ' + nom + ',' : 'Hola,',
    cuerpo: 'Gracias por pedir las guías. Te las adjunto en este correo (PDF): ' + lista.join(', ') + '. Léelas a tu ritmo, sin presión; puedes volver a ellas cuando las necesites.',
    nota: 'Estas guías son material de apoyo y de primeros auxilios psicológicos. No reemplazan la atención de un profesional de la salud.',
    crisis: 'Si estás pasando por un momento muy difícil o piensas en hacerte daño, no estás solo/a. En Colombia puedes llamar ya a la Línea 106 (salud mental, 24 h), a la línea de emergencias 123 o a la Teleorientación del Ministerio de Salud al 192, opción 4. Si estás fuera de Colombia, llama al número de emergencias de tu país.',
    cierre: 'Con cariño,<br>Neuro Cian · IA de Desahogo',
    pie: 'Recibes este correo porque solicitaste estas guías en ia-desahogo.vercel.app. Solo te lo enviamos una vez; no te enviaremos más correos. Si no fuiste tú, ignóralo o responde para que borremos tu dirección.'
  } : {
    asunto: 'Your IA de Desahogo guides: ' + lista.join(', '),
    hola: nom ? 'Hello ' + nom + ',' : 'Hello,',
    cuerpo: 'Thank you for requesting the guides. They are attached to this email (PDF): ' + lista.join(', ') + '. Note: the guides are written in Spanish. Read them at your own pace.',
    nota: 'These guides are supportive psychological first-aid material. They do not replace care from a health professional.',
    crisis: 'If you are going through a very hard moment or thinking about harming yourself, you are not alone. Please call your local emergency number or crisis line right now. In Colombia: Line 106 (mental health, 24 h), 123 (emergencies), or 192 option 4.',
    cierre: 'With care,<br>Neuro Cian · IA de Desahogo',
    pie: 'You receive this email because you requested these guides at ia-desahogo.vercel.app. We send it only once and will not email you again. If this was not you, ignore it or reply and we will delete your address.'
  };
  var html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:auto;color:#1f2d33;line-height:1.55">' +
    '<h2 style="color:#284D54;margin:0 0 12px">IA de Desahogo</h2>' +
    '<p>' + T.hola + '</p><p>' + esc_(T.cuerpo) + '</p>' +
    (crisis ? '<p style="background:#fff4e5;border-left:4px solid #e08a00;padding:10px 12px;border-radius:6px">' + esc_(T.crisis) + '</p>' : '') +
    '<p style="font-size:14px;color:#4a5a60">' + esc_(T.nota) + '</p><p>' + T.cierre + '</p>' +
    '<hr style="border:none;border-top:1px solid #dde4e6"><p style="font-size:12px;color:#6b7a80">' + esc_(T.pie) + '</p></div>';
  var texto = T.hola + '\n\n' + T.cuerpo + '\n\n' + (crisis ? T.crisis + '\n\n' : '') + T.nota + '\n\n' + T.cierre.replace('<br>', '\n') + '\n\n' + T.pie;
  return { asunto: T.asunto, html: html, texto: texto };
}

// ====== REGISTRO EN HOJA DE GOOGLE (se crea sola la primera vez) ======
function registrar_(email, ids, lang, estado) {
  try {
    var props = PropertiesService.getScriptProperties();
    var id = props.getProperty('SHEET_ID'), ss;
    if (id) { ss = SpreadsheetApp.openById(id); }
    else {
      ss = SpreadsheetApp.create('Solicitudes de guías - IA de Desahogo');
      props.setProperty('SHEET_ID', ss.getId());
      ss.getSheets()[0].appendRow(['Fecha', 'Correo', 'Guías', 'Idioma', 'Estado']);
    }
    ss.getSheets()[0].appendRow([new Date(), email, ids.join(', '), lang, estado]);
  } catch (e) {}
}

// ====== PRUEBA MANUAL: ejecútala una vez para autorizar permisos ======
function probar() {
  var r = procesar_({ name: 'Prueba', email: Session.getActiveUser().getEmail() || 'iadesahogo@gmail.com', guides: ['ansiedad'], lang: 'es', consent: true });
  Logger.log(JSON.stringify(r));
}
