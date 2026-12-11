/* Neuro Cian · Primeros auxilios — herramientas del celular (orientativas)
   Pulso con la cámara (PPG), pulso manual, respiración con el acelerómetro, llenado capilar,
   cronómetros de torniquete y de revisión de férula, ubicación para emergencias, linterna/silbato/vibración,
   ficha médica local y resumen de entrega (SAER).
   Rangos de referencia: OMS/CICR/FIME «Atención básica de emergencia», Módulo 1 (signos vitales normales).
   Todo se queda en el dispositivo: no se envía nada a ningún servidor. */
(function () {
  "use strict";
  var host = document.getElementById("tools");
  if (!host) return;
  var PA = window.PA || { K: function () { return "es"; }, L: function () { return "es"; } };
  function $(i) { return document.getElementById(i); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function K() { return PA.K(); }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function hhmm(ts) { var d = new Date(ts); return two(d.getHours()) + ":" + two(d.getMinutes()); }
  function mmss(ms) { var s = Math.max(0, Math.floor(ms / 1000)); var h = Math.floor(s / 3600); s -= h * 3600; var m = Math.floor(s / 60); s -= m * 60; return (h ? h + ":" + two(m) : m) + ":" + two(s); }

  /* ---------- textos ---------- */
  var S = {
    es: {
      h: "🩺 Herramientas del celular", intro: "Mediciones orientativas con la cámara y los sensores de su teléfono. No es un dispositivo médico: no mide presión arterial, saturación ni temperatura. Si la persona se ve mal, no espere a medir: CABCDE, llame a emergencias y traslade.",
      tabs: ["Signos vitales", "Cronómetros", "Ubicación y señales", "Ficha y entrega"],
      onl: "En línea", off: "Sin conexión (las guías funcionan igual)", bat: "Batería", wl: "Mantener pantalla encendida", wlOn: "Pantalla encendida: sí",
      who: "¿A quién mide?", ages: [["a", "Adulto"], ["m2", "Bebé hasta 2 meses"], ["m12", "Bebé de 2 a 12 meses"], ["y3", "Niño de 1 a 3 años"], ["y5", "Niño de 4 a 5 años"]],
      agenote: "La guía solo trae rangos de referencia para adultos y niños hasta 5 años.",
      hrT: "❤️ Pulso con la cámara", hrI: "Cubra con la yema del dedo la cámara trasera y el flash, sin apretar fuerte. Quédese quieto 30 segundos. Si el teléfono no enciende el flash, hágalo en un lugar muy iluminado.",
      hrB: "Medir pulso con la cámara", hrStop: "Detener", hrNoCam: "No se pudo usar la cámara. Revise el permiso o use el pulso manual.", hrNoFinger: "No detecto el dedo: cubra bien la cámara y el flash.", hrHold: "Mantenga el dedo quieto…", hrTorch: "Flash encendido", hrNoTorch: "Este teléfono no permite encender el flash desde la página: busque buena luz.",
      hrPoor: "La señal fue de baja calidad. Repita con el dedo quieto, o use el pulso manual.", q: ["buena", "regular", "baja"], qL: "Calidad de la señal: ",
      tapT: "✋ Pulso manual", tapI: "Con los dedos (no el pulgar) busque el pulso en la muñeca, y toque el botón con cada latido (mínimo 8). En bebés, el pulso se toma en la parte interna del brazo.", tapB: "Toque con cada latido", tapR: "Reiniciar", tapN: "latidos contados",
      rrT: "🫁 Respiración con el acelerómetro", rrI: "Acueste a la persona boca arriba y apoye el teléfono plano sobre su pecho o abdomen, sin sujetarlo. Que respire con normalidad 60 segundos.", rrB: "Medir respiración", rrNo: "Este teléfono o navegador no entrega datos de movimiento. Cuente las respiraciones (subidas del pecho) durante 30 segundos y multiplique por 2.", rrCount: "Medición…", rrPoor: "No pude ver un patrón claro. Repita con el teléfono bien apoyado, o cuente las respiraciones a mano durante 30 segundos.",
      capT: "🎨 Llenado capilar", capI: "Presione la yema o la uña unos segundos hasta que se ponga blanca. Toque «Solté» al soltar y «Volvió el color» cuando el color regrese.", capA: "Solté", capB: "Volvió el color", capR: "segundos",
      res: "Mediciones", noRes: "Aún no hay mediciones.", clear: "Borrar mediciones", bpm: "latidos por minuto", rpm: "respiraciones por minuto", ref: "Referencia de la guía",
      ok: "Dentro del rango de referencia.", out: "Fuera del rango de referencia de la guía. No es un diagnóstico: revise CABCDE, busque signos de choque (piel fría, pálida y sudorosa, llenado capilar lento), pida ayuda y traslade.", alarm: "Menos de 8 respiraciones por minuto es un signo de alarma en adultos: llame a emergencias ya.", slow: "Más de 3 segundos es lento: posible mala perfusión. Revise sangrado y choque, pida ayuda.", fastcap: "Dentro de lo esperado (3 segundos o menos).",
      disc: "Orientativo: la cámara y los sensores del teléfono pueden fallar con movimiento, poca luz o dedos fríos.",
      tqT: "🎗️ Torniquete: hora de colocación", tqI: "Si aplicó un torniquete, anote la hora exacta aquí y muéstrela al personal médico. Nunca lo afloje sin consultar a un profesional de la salud.", tqB: "Registrar torniquete ahora", tqSite: "¿Dónde? (ej. muslo derecho)", tqSince: "Puesto a las", tqEl: "Tiempo transcurrido", tqClr: "Quitar registro", tqAsk: "¿Quitar el registro del torniquete? Esto no afloja el torniquete.",
      spT: "⏰ Revisar la férula cada hora", spI: "Después de entablillar, la guía pide revisar pulso, sensibilidad, movimiento y color de los dedos y luego cada hora. La alarma suena con la app abierta.", spB: "Iniciar recordatorio", spStop: "Detener", spNext: "Próxima revisión a las", spNow: "¡Hora de revisar la férula! Pulso, sensibilidad, movimiento y color de los dedos. Si empeoran, afloje las vendas y pida ayuda.", spDone: "Hecho, reiniciar 1 hora", spNote: "Mantenga la app abierta: el navegador no puede sonar si se cierra.",
      locT: "📍 Mi ubicación para emergencias", locI: "Obtenga sus coordenadas para dictarlas al operador o enviarlas por mensaje.", locB: "Obtener mi ubicación", locWait: "Buscando señal GPS…", locErr: "No pude obtener la ubicación. Revise el permiso y que el GPS esté activo.", locAcc: "precisión aprox.", locMap: "Abrir en el mapa", locShare: "Compartir", locWa: "WhatsApp", locSms: "SMS", locCopy: "Copiar", copied: "Copiado",
      locMsg: "EMERGENCIA. Necesito ayuda. Mi ubicación: ", locDict: "Dicte al operador: latitud {a}, longitud {o}.",
      sigT: "🔦 Señales", sigI: "Linterna, silbato y vibración para que lo encuentren (lista de equipo de la guía: silbato, linterna).", torch: "Linterna", whistle: "Silbato", vib: "Vibrar SOS", screen: "Pantalla blanca", off: "Apagar", noTorch: "Este teléfono no deja encender el flash desde la página: use «Pantalla blanca».",
      ficT: "📋 Ficha médica (queda solo en este teléfono)", fic: [["name", "Nombre"], ["age", "Edad"], ["allergies", "Alergias"], ["meds", "Medicamentos"], ["cond", "Enfermedades previas"], ["contact", "Contacto de emergencia (nombre y teléfono)"]], ficS: "Guardar", ficOk: "Guardado en este teléfono",
      saerT: "🤝 Resumen de entrega (SAER)", saerI: "Junta la ficha, las mediciones, el torniquete y la ubicación para entregarlos al personal de salud, en el orden S-A-E-R de la guía.", saerB: "Generar resumen", saerC: "Copiar", saerSh: "Compartir",
      sS: "S · SITUACIÓN", sA: "A · ANTECEDENTES", sE: "E · EVALUACIÓN", sR: "R · RECOMENDACIÓN", sNone: "(sin datos)", sRec: "Traslado a un centro de salud. Confirmar que el receptor repita lo importante.",
      sName: "Persona", sLoc: "Ubicación", sMeas: "Mediciones orientativas del celular", sTq: "Torniquete puesto a las", sAller: "Alergias", sMeds: "Medicamentos", sCond: "Enfermedades previas", sCont: "Contacto"
    },
    en: {
      h: "🩺 Phone tools", intro: "Orientative measurements with your phone's camera and sensors. It is not a medical device: it does not measure blood pressure, oxygen saturation or temperature. If the person looks unwell, do not wait to measure: CABCDE, call emergency services and transfer.",
      tabs: ["Vital signs", "Timers", "Location & signals", "Card & handover"],
      onl: "Online", off: "Offline (the guides still work)", bat: "Battery", wl: "Keep screen on", wlOn: "Screen on: yes",
      who: "Who are you measuring?", ages: [["a", "Adult"], ["m2", "Baby up to 2 months"], ["m12", "Baby 2–12 months"], ["y3", "Child 1–3 years"], ["y5", "Child 4–5 years"]],
      agenote: "The guide only gives reference ranges for adults and children up to 5 years.",
      hrT: "❤️ Pulse with the camera", hrI: "Cover the rear camera and flash with your fingertip, without pressing hard. Stay still for 30 seconds. If the phone cannot turn on the flash, do it in a very bright place.",
      hrB: "Measure pulse with camera", hrStop: "Stop", hrNoCam: "Could not use the camera. Check the permission or use the manual pulse.", hrNoFinger: "I cannot detect the finger: cover the camera and flash fully.", hrHold: "Hold your finger still…", hrTorch: "Flash on", hrNoTorch: "This phone does not let the page turn on the flash: find good light.",
      hrPoor: "The signal was poor. Repeat with the finger still, or use the manual pulse.", q: ["good", "fair", "low"], qL: "Signal quality: ",
      tapT: "✋ Manual pulse", tapI: "With your fingers (not the thumb) find the pulse at the wrist and tap the button on every beat (at least 8). In babies, take the pulse on the inside of the upper arm.", tapB: "Tap on each beat", tapR: "Reset", tapN: "beats counted",
      rrT: "🫁 Breathing with the accelerometer", rrI: "Lay the person face up and rest the phone flat on their chest or abdomen, without holding it. Ask them to breathe normally for 60 seconds.", rrB: "Measure breathing", rrNo: "This phone or browser does not provide motion data. Count breaths (chest rises) for 30 seconds and multiply by 2.", rrCount: "Measuring…", rrPoor: "I could not see a clear pattern. Repeat with the phone well supported, or count breaths by hand for 30 seconds.",
      capT: "🎨 Capillary refill", capI: "Press a fingertip or nail for a few seconds until it turns white. Tap “Released” when you let go and “Colour back” when the colour returns.", capA: "Released", capB: "Colour back", capR: "seconds",
      res: "Measurements", noRes: "No measurements yet.", clear: "Clear measurements", bpm: "beats per minute", rpm: "breaths per minute", ref: "Guide reference",
      ok: "Within the reference range.", out: "Outside the guide's reference range. Not a diagnosis: check CABCDE, look for signs of shock (cold, pale, sweaty skin, slow capillary refill), get help and transfer.", alarm: "Fewer than 8 breaths per minute is an alarm sign in adults: call emergency services now.", slow: "Over 3 seconds is slow: possible poor perfusion. Check for bleeding and shock, get help.", fastcap: "As expected (3 seconds or less).",
      disc: "Orientative: the camera and sensors can fail with movement, low light or cold fingers.",
      tqT: "🎗️ Tourniquet: time applied", tqI: "If you applied a tourniquet, note the exact time here and show it to medical staff. Never loosen it without consulting a health professional.", tqB: "Log tourniquet now", tqSite: "Where? (e.g. right thigh)", tqSince: "Applied at", tqEl: "Elapsed time", tqClr: "Remove log", tqAsk: "Remove the tourniquet log? This does not loosen the tourniquet.",
      spT: "⏰ Check the splint every hour", spI: "After splinting, the guide asks to check pulse, feeling, movement and colour of the fingers/toes, then every hour. The alarm sounds while the app is open.", spB: "Start reminder", spStop: "Stop", spNext: "Next check at", spNow: "Time to check the splint! Pulse, feeling, movement and colour of the fingers/toes. If they worsen, loosen the bandages and get help.", spDone: "Done, restart 1 hour", spNote: "Keep the app open: the browser cannot sound if it is closed.",
      locT: "📍 My location for emergencies", locI: "Get your coordinates to read to the operator or send by message.", locB: "Get my location", locWait: "Looking for GPS signal…", locErr: "Could not get the location. Check the permission and that GPS is on.", locAcc: "accuracy approx.", locMap: "Open in map", locShare: "Share", locWa: "WhatsApp", locSms: "SMS", locCopy: "Copy", copied: "Copied",
      locMsg: "EMERGENCY. I need help. My location: ", locDict: "Tell the operator: latitude {a}, longitude {o}.",
      sigT: "🔦 Signals", sigI: "Flashlight, whistle and vibration so you can be found (guide equipment list: whistle, flashlight).", torch: "Flashlight", whistle: "Whistle", vib: "Vibrate SOS", screen: "White screen", off: "Turn off", noTorch: "This phone does not let the page turn on the flash: use “White screen”.",
      ficT: "📋 Medical card (stays only on this phone)", fic: [["name", "Name"], ["age", "Age"], ["allergies", "Allergies"], ["meds", "Medicines"], ["cond", "Previous illnesses"], ["contact", "Emergency contact (name and phone)"]], ficS: "Save", ficOk: "Saved on this phone",
      saerT: "🤝 Handover summary (SAER)", saerI: "Gathers the card, measurements, tourniquet and location to give to health staff, in the guide's S-A-E-R order.", saerB: "Generate summary", saerC: "Copy", saerSh: "Share",
      sS: "S · SITUATION", sA: "A · BACKGROUND", sE: "E · ASSESSMENT", sR: "R · RECOMMENDATION", sNone: "(no data)", sRec: "Transfer to a health facility. Ask the receiver to repeat the key information.",
      sName: "Person", sLoc: "Location", sMeas: "Orientative phone measurements", sTq: "Tourniquet applied at", sAller: "Allergies", sMeds: "Medicines", sCond: "Previous illnesses", sCont: "Contact"
    }
  };
  function T() { return S[K()]; }

  /* ---------- rangos de la guía ---------- */
  var RANGE = { a: { hr: [60, 100], rr: [10, 20] }, m2: { hr: [100, 160], rr: [40, 60] }, m12: { hr: [100, 160], rr: [25, 50] }, y3: { hr: [90, 150], rr: [20, 40] }, y5: { hr: [80, 140], rr: [20, 40] } };
  function interp(kind, val, grp) {
    var t = T(), r = RANGE[grp] || RANGE.a;
    if (kind === "cap") return val > 3 ? { lvl: "warn", text: t.slow } : { lvl: "ok", text: t.fastcap };
    var rg = r[kind], inR = val >= rg[0] && val <= rg[1];
    var txt = inR ? t.ok : t.out;
    if (kind === "rr" && grp === "a" && val < 8) txt = t.alarm;
    return { lvl: inR ? "ok" : "warn", text: txt + " (" + t.ref + ": " + rg[0] + "–" + rg[1] + ")" };
  }

  /* ---------- procesamiento de señal (puro, probado) ---------- */
  function resample(ts, vs, hz) {
    var out = [], t0 = ts[0], t1 = ts[ts.length - 1], dt = 1 / hz, j = 0;
    for (var t = t0; t <= t1; t += dt) {
      while (j < ts.length - 2 && ts[j + 1] < t) j++;
      var a = ts[j], b = ts[j + 1], f = b > a ? (t - a) / (b - a) : 0;
      out.push(vs[j] + (vs[j + 1] - vs[j]) * Math.max(0, Math.min(1, f)));
    }
    return out;
  }
  function movavg(x, w) {
    var o = new Array(x.length), s = 0, q = [], h = Math.max(1, w | 0);
    for (var i = 0; i < x.length; i++) { s += x[i]; q.push(x[i]); if (q.length > h) s -= q.shift(); o[i] = s / q.length; }
    return o;
  }
  function centered(x, w) { // media móvil centrada
    var n = x.length, o = new Array(n), h = Math.floor(w / 2), pre = [0];
    for (var i = 0; i < n; i++) pre.push(pre[i] + x[i]);
    for (i = 0; i < n; i++) { var a = Math.max(0, i - h), b = Math.min(n, i + h + 1); o[i] = (pre[b] - pre[a]) / (b - a); }
    return o;
  }
  function bandSignal(ts, vs, hz, trendSec, smoothSamples) {
    var x = resample(ts, vs, hz), tr = centered(x, Math.round(trendSec * hz)), y = x.map(function (v, i) { return v - tr[i]; });
    if (smoothSamples > 1) y = centered(y, smoothSamples);
    return y;
  }
  function autoFreq(y, hz, minSec, maxSec) { // mejor periodo por autocorrelación normalizada
    var n = y.length, mean = 0, i, k; for (i = 0; i < n; i++) mean += y[i]; mean /= n;
    var z = y.map(function (v) { return v - mean; }), e0 = 0; for (i = 0; i < n; i++) e0 += z[i] * z[i];
    if (!e0) return null;
    var lo = Math.max(2, Math.floor(minSec * hz)), hi = Math.min(n - 3, Math.ceil(maxSec * hz)), ac = [], best = -2, bl = -1;
    for (k = lo - 1; k <= hi + 1; k++) { var s = 0; for (i = 0; i + k < n; i++) s += z[i] * z[i + k]; ac[k] = s / e0 * (n / (n - k)); }
    for (k = lo; k <= hi; k++) if (ac[k] > ac[k - 1] && ac[k] >= ac[k + 1] && ac[k] > best) { best = ac[k]; bl = k; }
    if (bl < 0) return null;
    for (k = lo; k < bl; k++) if (ac[k] > ac[k - 1] && ac[k] >= ac[k + 1] && ac[k] >= 0.8 * best) { bl = k; best = ac[k]; break; } // primer pico fuerte: evita tomar el doble del periodo
    var a = ac[bl - 1], b = ac[bl], c = ac[bl + 1], d = a - 2 * b + c, off = d ? 0.5 * (a - c) / d : 0;
    return { period: (bl + off) / hz, strength: best };
  }
  function analyzeHR(ts, vs) { // 40–180 lpm
    if (ts.length < 90) return null;
    var hz = 30, y = bandSignal(ts, vs, hz, 1.2, 5), r = autoFreq(y, hz, 60 / 180, 60 / 40);
    if (!r) return null;
    return { value: Math.round(60 / r.period), strength: r.strength };
  }
  function analyzeRR(ts, vs) { // 6–60 rpm
    if (ts.length < 200) return null;
    var hz = 20, y = bandSignal(ts, vs, hz, 12, 5), r = autoFreq(y, hz, 1.0, 10);
    if (!r) return null;
    return { value: Math.round(60 / r.period), strength: r.strength };
  }
  function qualityOf(s) { return s >= 0.6 ? 0 : s >= 0.35 ? 1 : 2; }
  window.PAT = { analyzeHR: analyzeHR, analyzeRR: analyzeRR, interp: interp, qualityOf: qualityOf };

  /* ---------- estado ---------- */
  var grp = load("pa_grp", "a"), meas = load("pa_meas", []), tq = load("pa_tq", null), sp = load("pa_sp", null), ficha = load("pa_fic", {}), loc = null;
  var wake = null, wakeWant = load("pa_wl", false);
  function addMeas(kind, val, extra) {
    meas.push({ kind: kind, val: val, t: Date.now(), grp: grp, q: extra }); if (meas.length > 20) meas.shift(); save("pa_meas", meas); drawMeas();
  }

  /* ---------- armado de la interfaz ---------- */
  var css = el("style");
  css.textContent = "#tools .tabs{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}#tools .tabs button{border:1.5px solid var(--line);background:var(--surface);color:var(--fg);border-radius:99px;padding:8px 13px;font:inherit;font-weight:700;font-size:.9rem;cursor:pointer}#tools .tabs button[aria-selected=true]{background:var(--blue);color:var(--bg);border-color:var(--blue)}" +
    "#tools .tp{display:none}#tools .tp.on{display:block}#tools .card h3{margin:0 0 6px;font-size:1.05rem;color:var(--blue)}#tools .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}" +
    "#tools .big{font-size:2.6rem;font-weight:800;line-height:1.1}#tools .st{font-size:.9rem;opacity:.9;min-height:1.4em}#tools canvas{width:100%;height:80px;background:var(--surface2);border-radius:10px;display:block}" +
    "#tools .lv-ok{color:#1e8a4c;font-weight:700}#tools .lv-warn{color:var(--red);font-weight:700}#tools input[type=text],#tools textarea,#tools select{font:inherit;padding:9px 10px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);color:var(--fg);width:100%}" +
    "#tools label.f{display:block;margin:8px 0;font-size:.9rem;font-weight:700}#tools .mi{padding:8px 0;border-top:1px solid var(--line)}#tools pre{white-space:pre-wrap;word-wrap:break-word;background:var(--surface2);border-radius:10px;padding:10px;font:inherit;font-size:.9rem}" +
    "#tools .alarm{background:var(--red);color:#fff;border-radius:12px;padding:12px 14px;margin:8px 0;font-weight:700}#tools .meta{display:flex;gap:12px;flex-wrap:wrap;font-size:.85rem;opacity:.9}#whiteScreen{position:fixed;inset:0;background:#fff;z-index:9999;display:none;align-items:flex-end;justify-content:center;padding:24px}#whiteScreen button{font-size:1.1rem}";
  document.head.appendChild(css);
  var ws = el("div"); ws.id = "whiteScreen"; var wsb = el("button", "btn r", "✕"); ws.appendChild(wsb); document.body.appendChild(ws);

  host.innerHTML = '<h2 id="tl-h"></h2><p class="note" id="tl-i"></p><div class="meta"><span id="tl-net"></span><span id="tl-bat"></span><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="tl-wl"><span id="tl-wll"></span></label></div>' +
    '<div class="tabs" id="tl-tabs" role="tablist"></div>' +
    '<div class="tp" id="pn0"></div><div class="tp" id="pn1"></div><div class="tp" id="pn2"></div><div class="tp" id="pn3"></div>';

  function card(h, inner) { var c = el("div", "card"); c.appendChild(el("h3", null, h)); if (inner) c.appendChild(inner); return c; }
  function btn(txt, cls, fn) { var b = el("button", "btn " + (cls || ""), txt); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }

  /* ---- batería, red, wake lock ---- */
  function netBat() {
    var t = T(); $("tl-net").textContent = (navigator.onLine ? "🟢 " + t.onl : "🟠 " + t.off);
    if (navigator.getBattery) navigator.getBattery().then(function (b) { $("tl-bat").textContent = "🔋 " + t.bat + " " + Math.round(b.level * 100) + "%" + (b.charging ? " ⚡" : ""); }).catch(function () {});
  }
  window.addEventListener("online", netBat); window.addEventListener("offline", netBat);
  function getWake() {
    try { if (navigator.wakeLock && wakeWant) navigator.wakeLock.request("screen").then(function (l) { wake = l; l.addEventListener("release", function () { wake = null; }); }).catch(function () {}); } catch (e) {}
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && wakeWant && !wake) getWake(); });
  $("tl-wl").addEventListener("change", function () { wakeWant = this.checked; save("pa_wl", wakeWant); if (wakeWant) getWake(); else if (wake) { try { wake.release(); } catch (e) {} } });

  /* ---- pestaña 0: signos vitales ---- */
  var ppg = null, resp = null, taps = [], capT0 = 0, capTimer = null;
  function buildVitals() {
    var t = T(), p = $("pn0"); p.innerHTML = "";
    var sel = el("select"); sel.id = "grp"; t.ages.forEach(function (a) { var o = el("option", null, a[1]); o.value = a[0]; sel.appendChild(o); }); sel.value = grp;
    sel.addEventListener("change", function () { grp = sel.value; save("pa_grp", grp); drawMeas(); });
    var wrap = el("div"); var lb = el("label", "f", t.who); lb.appendChild(sel); wrap.appendChild(lb); wrap.appendChild(el("p", "note", t.agenote)); p.appendChild(wrap);

    // pulso con cámara
    var c1 = el("div"); c1.appendChild(el("p", "note", t.hrI));
    var cv = el("canvas"); cv.id = "hrcv"; cv.width = 600; cv.height = 80; c1.appendChild(cv);
    var vd = el("video"); vd.id = "hrv"; vd.setAttribute("playsinline", ""); vd.muted = true; vd.style.cssText = "position:absolute;width:1px;height:1px;opacity:0;pointer-events:none"; c1.appendChild(vd);
    var big = el("div", "big", "—"); big.id = "hrbig"; c1.appendChild(big); var st = el("div", "st"); st.id = "hrst"; c1.appendChild(st);
    var row = el("div", "row"); var b = btn(t.hrB, "", startPPG); b.id = "hrgo"; row.appendChild(b); c1.appendChild(row);
    p.appendChild(card(t.hrT, c1));

    // pulso manual
    var c2 = el("div"); c2.appendChild(el("p", "note", t.tapI)); var tb = el("div", "big", "—"); tb.id = "tapbig"; c2.appendChild(tb); var ts = el("div", "st"); ts.id = "tapst"; c2.appendChild(ts);
    var r2 = el("div", "row"); var tbtn = btn(t.tapB, "r", onTap); tbtn.id = "tapbtn"; tbtn.style.cssText = "min-width:60%;min-height:64px;font-size:1.1rem"; r2.appendChild(tbtn); r2.appendChild(btn(t.tapR, "g", function () { taps = []; drawTap(); })); c2.appendChild(r2);
    p.appendChild(card(t.tapT, c2));

    // respiración
    var c3 = el("div"); c3.appendChild(el("p", "note", t.rrI)); var rb = el("div", "big", "—"); rb.id = "rrbig"; c3.appendChild(rb); var rs = el("div", "st"); rs.id = "rrst"; c3.appendChild(rs);
    var r3 = el("div", "row"); var rgo = btn(t.rrB, "", startResp); rgo.id = "rrgo"; r3.appendChild(rgo); c3.appendChild(r3);
    p.appendChild(card(t.rrT, c3));

    // llenado capilar
    var c4 = el("div"); c4.appendChild(el("p", "note", t.capI)); var cb = el("div", "big", "—"); cb.id = "capbig"; c4.appendChild(cb);
    var r4 = el("div", "row"); var ca = btn(t.capA, "", capStart); ca.id = "capa"; var cbn = btn(t.capB, "g", capStop); cbn.id = "capb"; cbn.disabled = true; r4.appendChild(ca); r4.appendChild(cbn); c4.appendChild(r4);
    p.appendChild(card(t.capT, c4));

    // resultados
    var c5 = el("div"); var ml = el("div"); ml.id = "measlist"; c5.appendChild(ml); c5.appendChild(el("p", "note", t.disc));
    var r5 = el("div", "row"); r5.appendChild(btn(t.clear, "g", function () { meas = []; save("pa_meas", meas); drawMeas(); })); c5.appendChild(r5);
    p.appendChild(card(t.res, c5));
    drawTap(); drawMeas();
  }
  function drawMeas() {
    var ml = $("measlist"); if (!ml) return; var t = T(); ml.innerHTML = "";
    if (!meas.length) { ml.appendChild(el("p", "note", t.noRes)); return; }
    meas.slice().reverse().forEach(function (m) {
      var d = el("div", "mi"), i = interp(m.kind, m.val, m.grp || grp);
      var lbl = m.kind === "hr" ? "❤️ " + m.val + " " + t.bpm : m.kind === "rr" ? "🫁 " + m.val + " " + t.rpm : "🎨 " + m.val + " " + t.capR;
      d.appendChild(el("b", null, hhmm(m.t) + " · " + lbl));
      if (m.q != null && m.kind !== "cap") d.appendChild(el("span", "note", "  · " + t.qL + t.q[m.q]));
      d.appendChild(el("div", "lv-" + i.lvl, i.text)); ml.appendChild(d);
    });
  }

  /* pulso con cámara */
  function stopStream(s) { try { s && s.getTracks().forEach(function (tr) { tr.stop(); }); } catch (e) {} }
  function startPPG() {
    var t = T(), st = $("hrst"), big = $("hrbig"), go = $("hrgo");
    if (ppg) { endPPG(true); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { st.textContent = t.hrNoCam; return; }
    st.textContent = "…"; wakeWant = true; getWake();
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 320 }, height: { ideal: 240 }, frameRate: { ideal: 30 } }, audio: false }).then(function (stream) {
      var v = $("hrv"); v.srcObject = stream; v.play().catch(function () {});
      var tr = stream.getVideoTracks()[0], torch = false;
      try { var cap = tr.getCapabilities ? tr.getCapabilities() : {}; if (cap.torch) { tr.applyConstraints({ advanced: [{ torch: true }] }).catch(function () {}); torch = true; } } catch (e) {}
      ppg = { stream: stream, ts: [], vs: [], t0: null, tStart: null, torch: torch, timer: null, finger: false, last: 0 };
      go.textContent = t.hrStop; big.textContent = "…";
      st.textContent = (torch ? "🔦 " + t.hrTorch + ". " : t.hrNoTorch + " ") + t.hrNoFinger;
      var cvs = document.createElement("canvas"); cvs.width = 24; cvs.height = 24; var cx = cvs.getContext("2d", { willReadFrequently: true });
      ppg.timer = setInterval(function () {
        if (!ppg) return; var now = performance.now() / 1000;
        if (v.readyState < 2) return;
        try { cx.drawImage(v, 0, 0, 24, 24); var d = cx.getImageData(0, 0, 24, 24).data, r = 0, g = 0, b = 0, n = d.length / 4; for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; } r /= n; g /= n; b /= n;
          var finger = r > 60 && r / (r + g + b + 1) > 0.5;
          if (finger) { if (ppg.tStart == null) { ppg.tStart = now; ppg.ts = []; ppg.vs = []; } ppg.ts.push(now); ppg.vs.push(r); }
          else if (ppg.finger) { ppg.tStart = null; ppg.ts = []; ppg.vs = []; }
          ppg.finger = finger; ppg.rgb = [r, g, b];
          var el_ = ppg.tStart == null ? 0 : now - ppg.tStart;
          st.textContent = finger ? (ppg.torch ? "🔦 " : "") + t.hrHold + " " + Math.min(30, Math.floor(el_)) + " / 30 s" : (ppg.torch ? "🔦 " : "") + t.hrNoFinger;
          drawWave();
          if (finger && el_ >= 8 && now - ppg.last > 3) { ppg.last = now; var live = analyzeHR(ppg.ts, ppg.vs); if (live) big.textContent = live.value; }
          if (finger && el_ >= 30) endPPG(false);
        } catch (e) {}
      }, 33);
    }).catch(function () { st.textContent = t.hrNoCam; ppg = null; });
  }
  function drawWave() {
    var cv = $("hrcv"); if (!cv || !ppg) return; var c = cv.getContext("2d"), w = cv.width, h = cv.height; c.clearRect(0, 0, w, h);
    var n = ppg.ts.length; if (n < 30) return; var N = Math.min(n, 150), v = ppg.vs.slice(n - N), mn = Math.min.apply(null, v), mx = Math.max.apply(null, v), rg = (mx - mn) || 1;
    c.strokeStyle = "#e0452f"; c.lineWidth = 3; c.beginPath(); v.forEach(function (y, i) { var X = i / (N - 1) * w, Y = h - 6 - (y - mn) / rg * (h - 12); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke();
  }
  function endPPG(cancel) {
    if (!ppg) return; var t = T(), p = ppg; ppg = null; clearInterval(p.timer);
    try { if (p.torch) p.stream.getVideoTracks()[0].applyConstraints({ advanced: [{ torch: false }] }); } catch (e) {} stopStream(p.stream);
    $("hrgo").textContent = t.hrB; var cv = $("hrcv"); if (cv) cv.getContext("2d").clearRect(0, 0, cv.width, cv.height);
    if (cancel) { $("hrst").textContent = ""; $("hrbig").textContent = "—"; return; }
    var r = analyzeHR(p.ts, p.vs);
    if (!r || qualityOf(r.strength) === 2) { $("hrbig").textContent = "—"; $("hrst").textContent = t.hrPoor; return; }
    $("hrbig").textContent = r.value; $("hrst").textContent = t.qL + t.q[qualityOf(r.strength)]; addMeas("hr", r.value, qualityOf(r.strength));
  }

  /* pulso manual */
  function onTap() { var n = performance.now() / 1000; if (taps.length && n - taps[taps.length - 1] > 3) taps = []; taps.push(n); if (navigator.vibrate) try { navigator.vibrate(20); } catch (e) {} drawTap(); }
  function tapBpm() { if (taps.length < 8) return null; var iv = []; for (var i = 1; i < taps.length; i++) iv.push(taps[i] - taps[i - 1]); iv.sort(function (a, b) { return a - b; }); var med = iv[Math.floor(iv.length / 2)]; return Math.round(60 / med); }
  function drawTap() {
    var t = T(), b = tapBpm(); if (!$("tapbig")) return; $("tapbig").textContent = b ? b : "—"; $("tapst").textContent = taps.length + " " + t.tapN;
    if (b && taps.length >= 12 && !drawTap.saved) { drawTap.saved = true; addMeas("hr", b, null); }
    if (taps.length === 0) drawTap.saved = false;
  }

  /* respiración */
  function startResp() {
    var t = T(), st = $("rrst"), big = $("rrbig"), go = $("rrgo");
    if (resp) { endResp(true); return; }
    function run() {
      resp = { ts: [], vs: [], t0: performance.now() / 1000 }; go.textContent = T().hrStop; wakeWant = true; getWake();
      resp.h = function (e) { var a = e.accelerationIncludingGravity; if (!a || a.x == null) return; var now = performance.now() / 1000; resp.ts.push(now); resp.vs.push(Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z)); };
      window.addEventListener("devicemotion", resp.h);
      resp.timer = setInterval(function () { if (!resp) return; var el_ = performance.now() / 1000 - resp.t0; if (el_ > 4 && resp.ts.length < 5) { endResp(true); st.textContent = t.rrNo; return; }
        st.textContent = T().rrCount + " " + Math.min(60, Math.floor(el_)) + " / 60 s"; if (el_ >= 60) endResp(false); }, 500);
    }
    try {
      if (typeof DeviceMotionEvent !== "undefined" && DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().then(function (s) { if (s === "granted") run(); else st.textContent = t.rrNo; }).catch(function () { st.textContent = t.rrNo; });
      else if (typeof DeviceMotionEvent === "undefined") st.textContent = t.rrNo; else run();
    } catch (e) { st.textContent = t.rrNo; }
  }
  function endResp(cancel) {
    if (!resp) return; var t = T(), r = resp; resp = null; clearInterval(r.timer); window.removeEventListener("devicemotion", r.h); $("rrgo").textContent = t.rrB;
    if (cancel) { $("rrst").textContent = ""; return; }
    var a = analyzeRR(r.ts, r.vs);
    if (!a || qualityOf(a.strength) === 2) { $("rrbig").textContent = "—"; $("rrst").textContent = t.rrPoor; return; }
    $("rrbig").textContent = a.value; $("rrst").textContent = t.qL + t.q[qualityOf(a.strength)]; addMeas("rr", a.value, qualityOf(a.strength));
  }

  /* llenado capilar */
  function capStart() { capT0 = performance.now(); $("capa").disabled = true; $("capb").disabled = false; $("capbig").textContent = "0.0"; clearInterval(capTimer); capTimer = setInterval(function () { $("capbig").textContent = ((performance.now() - capT0) / 1000).toFixed(1); }, 100); }
  function capStop() { clearInterval(capTimer); var s = (performance.now() - capT0) / 1000; $("capbig").textContent = s.toFixed(1); $("capa").disabled = false; $("capb").disabled = true; addMeas("cap", Math.round(s * 10) / 10, null); }

  /* ---- pestaña 1: cronómetros ---- */
  var beepCtx = null;
  function beep(n) { try { beepCtx = beepCtx || new (window.AudioContext || window.webkitAudioContext)(); var c = beepCtx; if (c.state === "suspended") c.resume(); for (var i = 0; i < (n || 3); i++) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = 0.25; o.connect(g); g.connect(c.destination); o.start(c.currentTime + i * 0.4); o.stop(c.currentTime + i * 0.4 + 0.2); } } catch (e) {} }
  function buildTimers() {
    var t = T(), p = $("pn1"); p.innerHTML = "";
    var c1 = el("div"); c1.appendChild(el("p", "note", t.tqI)); var inp = el("input"); inp.type = "text"; inp.id = "tqsite"; inp.placeholder = t.tqSite; c1.appendChild(inp);
    var out = el("div"); out.id = "tqout"; c1.appendChild(out);
    var row = el("div", "row"); var b = btn(t.tqB, "r", function () { tq = { t: Date.now(), site: $("tqsite").value.slice(0, 60) }; save("pa_tq", tq); drawTq(); }); b.id = "tqgo"; row.appendChild(b);
    row.appendChild(btn(t.tqClr, "g", function () { if (confirm(T().tqAsk)) { tq = null; save("pa_tq", tq); drawTq(); } })); c1.appendChild(row);
    p.appendChild(card(t.tqT, c1));
    var c2 = el("div"); c2.appendChild(el("p", "note", t.spI)); var so = el("div"); so.id = "spout"; c2.appendChild(so); var r2 = el("div", "row"); r2.id = "sprow"; c2.appendChild(r2); c2.appendChild(el("p", "note", t.spNote));
    p.appendChild(card(t.spT, c2)); drawTq(); drawSp();
  }
  function drawTq() {
    var o = $("tqout"); if (!o) return; var t = T(); o.innerHTML = "";
    if (!tq) return; var b = el("div", "big", hhmm(tq.t)); o.appendChild(b); o.appendChild(el("div", "st", t.tqSince + " " + hhmm(tq.t) + (tq.site ? " · " + tq.site : ""))); var e = el("div", "st"); e.id = "tqel"; o.appendChild(e); tickTq();
  }
  function tickTq() { var e = $("tqel"); if (e && tq) e.textContent = T().tqEl + ": " + mmss(Date.now() - tq.t); }
  var FAST = /[?&]fast=1/.test(location.search), HOUR = FAST ? 8000 : 3600000;
  function drawSp() {
    var o = $("spout"), r = $("sprow"); if (!o) return; var t = T(); o.innerHTML = ""; r.innerHTML = "";
    if (!sp) { var b = btn(t.spB, "", function () { sp = { next: Date.now() + HOUR }; save("pa_sp", sp); try { if (window.Notification && Notification.permission === "default") Notification.requestPermission(); } catch (e) {} beep(1); wakeWant = true; getWake(); drawSp(); }); b.id = "spgo"; r.appendChild(b); return; }
    if (Date.now() >= sp.next) { var a = el("div", "alarm", "⏰ " + t.spNow); a.id = "spalarm"; o.appendChild(a); r.appendChild(btn(t.spDone, "", function () { sp = { next: Date.now() + HOUR }; save("pa_sp", sp); drawSp(); })); }
    else { o.appendChild(el("div", "big", hhmm(sp.next))); o.appendChild(el("div", "st", t.spNext + " " + hhmm(sp.next))); }
    r.appendChild(btn(t.spStop, "g", function () { sp = null; save("pa_sp", sp); drawSp(); }));
  }
  var alarmed = false;
  setInterval(function () {
    tickTq();
    if (sp && Date.now() >= sp.next) {
      if (!alarmed) { alarmed = true; beep(3); if (navigator.vibrate) try { navigator.vibrate([300, 150, 300, 150, 300]); } catch (e) {} try { if (window.Notification && Notification.permission === "granted") new Notification("Neuro Cian", { body: T().spNow }); } catch (e) {} drawSp(); }
    } else alarmed = false;
  }, 1000);

  /* ---- pestaña 2: ubicación y señales ---- */
  var torchStream = null, whistle = null, vibT = null;
  function buildLoc() {
    var t = T(), p = $("pn2"); p.innerHTML = "";
    var c1 = el("div"); c1.appendChild(el("p", "note", t.locI)); var o = el("div"); o.id = "locout"; c1.appendChild(o); var r = el("div", "row"); r.id = "locrow"; var b = btn(t.locB, "", getLoc); b.id = "locgo"; r.appendChild(b); c1.appendChild(r);
    p.appendChild(card(t.locT, c1)); drawLoc();
    var c2 = el("div"); c2.appendChild(el("p", "note", t.sigI)); var st = el("div", "st"); st.id = "sigst"; c2.appendChild(st); var r2 = el("div", "row");
    var bt = btn("🔦 " + t.torch, "", toggleTorch); bt.id = "sigtorch"; var bw = btn("🔔 " + t.whistle, "g", toggleWhistle); bw.id = "sigwh"; var bv = btn("📳 " + t.vib, "g", toggleVib); bv.id = "sigvib"; var bs = btn("⬜ " + t.screen, "g", function () { ws.style.display = "flex"; });
    [bt, bw, bv, bs].forEach(function (x) { r2.appendChild(x); }); c2.appendChild(r2); p.appendChild(card(t.sigT, c2));
  }
  wsb.addEventListener("click", function () { ws.style.display = "none"; });
  function getLoc() {
    var t = T(), o = $("locout"); if (!navigator.geolocation) { o.textContent = t.locErr; return; } o.textContent = t.locWait;
    navigator.geolocation.getCurrentPosition(function (p) { loc = { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy, t: Date.now() }; drawLoc(); }, function () { $("locout").textContent = T().locErr; }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
  }
  function locUrl() { return "https://maps.google.com/?q=" + loc.lat.toFixed(6) + "," + loc.lon.toFixed(6); }
  function locText() { return T().locMsg + loc.lat.toFixed(6) + ", " + loc.lon.toFixed(6) + " (" + T().locAcc + " " + Math.round(loc.acc) + " m) " + locUrl(); }
  function drawLoc() {
    var o = $("locout"), r = $("locrow"); if (!o) return; var t = T(); o.innerHTML = ""; if (!loc) return;
    o.appendChild(el("div", "big", loc.lat.toFixed(5) + ", " + loc.lon.toFixed(5))); o.appendChild(el("div", "st", t.locAcc + " " + Math.round(loc.acc) + " m · " + hhmm(loc.t)));
    o.appendChild(el("div", "st", t.locDict.replace("{a}", loc.lat.toFixed(5)).replace("{o}", loc.lon.toFixed(5))));
    var row = el("div", "row"); var a = el("a", "btn g", "🗺️ " + t.locMap); a.href = locUrl(); a.target = "_blank"; a.rel = "noopener"; a.style.textDecoration = "none"; row.appendChild(a);
    if (navigator.share) row.appendChild(btn("↗ " + t.locShare, "g", function () { navigator.share({ text: locText() }).catch(function () {}); }));
    var wa = el("a", "btn g", "WhatsApp"); wa.href = "https://wa.me/?text=" + encodeURIComponent(locText()); wa.target = "_blank"; wa.rel = "noopener"; wa.style.textDecoration = "none"; row.appendChild(wa);
    var sm = el("a", "btn g", "SMS"); sm.href = "sms:?&body=" + encodeURIComponent(locText()); sm.style.textDecoration = "none"; row.appendChild(sm);
    row.appendChild(btn(t.locCopy, "g", function () { copy(locText(), this); })); o.appendChild(row);
  }
  function copy(txt, b) { var done = function () { var o = b.textContent; b.textContent = "✓ " + T().copied; setTimeout(function () { b.textContent = o; }, 1500); }; try { navigator.clipboard.writeText(txt).then(done).catch(function () {}); } catch (e) {} }
  function toggleTorch() {
    var t = T(), b = $("sigtorch"); if (torchStream) { stopStream(torchStream); torchStream = null; b.textContent = "🔦 " + t.torch; return; }
    if (!navigator.mediaDevices) { $("sigst").textContent = t.noTorch; return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false }).then(function (s) { var tr = s.getVideoTracks()[0], cap = tr.getCapabilities ? tr.getCapabilities() : {};
      if (!cap.torch) { stopStream(s); $("sigst").textContent = t.noTorch; return; }
      tr.applyConstraints({ advanced: [{ torch: true }] }).then(function () { torchStream = s; b.textContent = "🔦 " + t.off; }).catch(function () { stopStream(s); $("sigst").textContent = t.noTorch; });
    }).catch(function () { $("sigst").textContent = t.noTorch; });
  }
  function toggleWhistle() {
    var t = T(), b = $("sigwh"); if (whistle) { clearInterval(whistle.i); try { whistle.o.stop(); } catch (e) {} whistle = null; b.textContent = "🔔 " + t.whistle; return; }
    try { beepCtx = beepCtx || new (window.AudioContext || window.webkitAudioContext)(); var c = beepCtx; if (c.state === "suspended") c.resume(); var o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.value = 3000; g.gain.value = 0; o.connect(g); g.connect(c.destination); o.start();
      var on = false; var i = setInterval(function () { on = !on; g.gain.value = on ? 0.35 : 0; }, 350); whistle = { o: o, i: i }; b.textContent = "🔔 " + t.off; } catch (e) {}
  }
  function toggleVib() {
    var t = T(), b = $("sigvib"); if (vibT) { clearInterval(vibT); vibT = null; try { navigator.vibrate(0); } catch (e) {} b.textContent = "📳 " + t.vib; return; }
    if (!navigator.vibrate) { $("sigst").textContent = "—"; return; }
    var pat = [200, 200, 200, 200, 200, 200, 600, 200, 600, 200, 600, 200, 200, 200, 200, 200, 200, 1200]; navigator.vibrate(pat); vibT = setInterval(function () { navigator.vibrate(pat); }, pat.reduce(function (a, b) { return a + b; }, 0)); b.textContent = "📳 " + t.off;
  }

  /* ---- pestaña 3: ficha y entrega ---- */
  function buildFicha() {
    var t = T(), p = $("pn3"); p.innerHTML = "";
    var c1 = el("div"); t.fic.forEach(function (f) { var lb = el("label", "f", f[1]); var i = el("input"); i.type = "text"; i.id = "fic_" + f[0]; i.maxLength = 120; i.value = ficha[f[0]] || ""; lb.appendChild(i); c1.appendChild(lb); });
    var r = el("div", "row"); var sv = btn(t.ficS, "", function () { t.fic.forEach(function (f) { ficha[f[0]] = $("fic_" + f[0]).value; }); save("pa_fic", ficha); $("ficok").textContent = "✓ " + T().ficOk; }); r.appendChild(sv); var ok = el("span", "note"); ok.id = "ficok"; r.appendChild(ok); c1.appendChild(r);
    p.appendChild(card(t.ficT, c1));
    var c2 = el("div"); c2.appendChild(el("p", "note", t.saerI)); var pre = el("pre"); pre.id = "saerout"; pre.style.display = "none"; c2.appendChild(pre);
    var r2 = el("div", "row"); r2.appendChild(btn(t.saerB, "", genSaer)); var cb = btn(t.saerC, "g", function () { copy($("saerout").textContent, this); }); cb.id = "saercopy"; cb.hidden = true; r2.appendChild(cb);
    if (navigator.share) { var sh = btn("↗ " + t.saerSh, "g", function () { navigator.share({ text: $("saerout").textContent }).catch(function () {}); }); sh.id = "saershare"; sh.hidden = true; r2.appendChild(sh); }
    c2.appendChild(r2); p.appendChild(card(t.saerT, c2));
  }
  function genSaer() {
    var t = T(), f = {}; t.fic.forEach(function (x) { var i = $("fic_" + x[0]); f[x[0]] = i ? i.value : (ficha[x[0]] || ""); });
    var L = [], n = t.sNone;
    L.push(t.sS); L.push(t.sName + ": " + (f.name || n) + (f.age ? ", " + f.age : ""));
    L.push(t.sLoc + ": " + (loc ? loc.lat.toFixed(5) + ", " + loc.lon.toFixed(5) + " (" + locUrl() + ")" : n)); L.push("");
    L.push(t.sA); L.push(t.sAller + ": " + (f.allergies || n)); L.push(t.sMeds + ": " + (f.meds || n)); L.push(t.sCond + ": " + (f.cond || n)); L.push(t.sCont + ": " + (f.contact || n)); L.push("");
    L.push(t.sE); L.push(t.sMeas + ":");
    if (!meas.length) L.push("  " + n); else meas.slice(-8).forEach(function (m) { var s = m.kind === "hr" ? m.val + " " + t.bpm : m.kind === "rr" ? m.val + " " + t.rpm : m.val + " s (" + t.capT.replace(/^\S+\s/, "") + ")"; L.push("  " + hhmm(m.t) + " · " + s); });
    if (tq) L.push(t.sTq + " " + hhmm(tq.t) + (tq.site ? " (" + tq.site + ")" : "")); L.push("");
    L.push(t.sR); L.push(t.sRec);
    var pre = $("saerout"); pre.textContent = L.join("\n"); pre.style.display = "block"; $("saercopy").hidden = false; if ($("saershare")) $("saershare").hidden = false;
  }

  /* ---- pestañas ---- */
  var cur = load("pa_tab", 0);
  function build() {
    var t = T(); $("tl-h").textContent = t.h; $("tl-i").textContent = t.intro; $("tl-wll").textContent = t.wl; $("tl-wl").checked = wakeWant; netBat();
    var tb = $("tl-tabs"); tb.innerHTML = ""; t.tabs.forEach(function (x, i) { var b = el("button", null, x); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", i === cur); b.addEventListener("click", function () { cur = i; save("pa_tab", cur); show(); }); tb.appendChild(b); });
    buildVitals(); buildTimers(); buildLoc(); buildFicha(); show();
  }
  function show() { for (var i = 0; i < 4; i++) $("pn" + i).className = "tp" + (i === cur ? " on" : ""); Array.prototype.forEach.call($("tl-tabs").children, function (b, i) { b.setAttribute("aria-selected", i === cur); }); }
  window.PAT_render = function () { if (ppg) endPPG(true); if (resp) endResp(true); build(); };
  if (wakeWant) getWake();
  build();
})();
