/* ===== Accesibilidad de Neuro Cian =====
   Visual: texto grande, alto contraste, lectura en voz alta, dictado por voz, etiquetas para lectores de pantalla.
   Sordos: modo sordos (subtítulos activados, avisos con luz y vibración), recursos oficiales de lengua de señas colombiana (LSC)
   y espacio para videos en LSC (archivos lsc-*.mp4). Todo gratis y sin servidor: usa funciones del navegador. */
(function(){
  if(window.__a11y)return;window.__a11y=1;
  var D=document,H=D.documentElement;
  function lsGet(){try{return JSON.parse(localStorage.getItem("a11y")||"{}")}catch(e){return {}}}
  function lsSet(o){try{localStorage.setItem("a11y",JSON.stringify(o))}catch(e){}}
  var S=lsGet();
  var SIZES=[100,115,130,150,175];

  /* ---------- textos ---------- */
  var TXT={
   es:{fab:"Accesibilidad",title:"Accesibilidad",close:"Cerrar",
    vis:"Visión",size:"Tamaño del texto",contrast:"Alto contraste",motion:"Menos movimiento",
    read:"🔊 Leer esta página en voz alta",stop:"■ Detener lectura",auto:"Leer en voz alta las respuestas de Neuro Cian",speed:"Velocidad de la voz",
    deafT:"Sordos y baja audición",deaf:"Modo sordos: subtítulos y avisos con luz y vibración",
    deafNote:"Los videos tienen subtítulos: actívalos con el botón CC del video. En el modo sordos se activan solos.",
    lsc:"Lengua de señas colombiana (LSC)",
    lscRelay:"Centro de Relevo (MinTIC y Fenascol): llamadas e intérprete en línea, gratis, las 24 horas",
    lscInsor:"INSOR: Instituto Nacional para Sordos",
    lscVid:"Video en LSC de esta app",lscNone:"Todavía no hay video en lengua de señas para esta app. Se agregará cuando lo grabe un intérprete.",
    note:"En una emergencia grave llama al 123 o usa el Centro de Relevo. Esta app no reemplaza a las autoridades.",
    reset:"Quitar ajustes",skip:"Saltar al contenido",mic:"Dictar con la voz",micOn:"Escuchando…",micErr:"No pude usar el micrófono. Revisa el permiso del navegador.",
    flash:"ALERTA",flashSub:"Revisa la pantalla",
    brT:"Braille",brPage:"⠃ Pasar esta página a braille",brLast:"⠃ Pasar la última respuesta de Neuro Cian a braille",brSel:"(Si seleccionas un texto antes, se pasa solo ese texto.)",brCopy:"Copiar",brTxt:"Descargar braille (.txt)",brBrf:"Descargar para impresora braille (.brf)",brNone:"No encontré texto para pasar a braille.",brNote:"Es braille básico en español, sin contracciones. Antes de imprimirlo, pídele a una persona que sepa braille o al INCI que lo revise. Si usas lector de pantalla o línea braille, no lo necesitas: ya funcionan con esta página.",brInci:"INCI: Instituto Nacional para Ciegos",brBox:"Texto en braille",brCopied:"Copiado"},
   en:{fab:"Accessibility",title:"Accessibility",close:"Close",
    vis:"Vision",size:"Text size",contrast:"High contrast",motion:"Less motion",
    read:"🔊 Read this page aloud",stop:"■ Stop reading",auto:"Read Neuro Cian's replies aloud",speed:"Voice speed",
    deafT:"Deaf and hard of hearing",deaf:"Deaf mode: captions and light and vibration alerts",
    deafNote:"Videos have captions: turn them on with the video's CC button. Deaf mode turns them on for you.",
    lsc:"Colombian Sign Language (LSC)",
    lscRelay:"Centro de Relevo (MinTIC and Fenascol): free calls and online interpreter, 24 hours",
    lscInsor:"INSOR: National Institute for the Deaf",
    lscVid:"LSC video for this app",lscNone:"There is no sign language video for this app yet. It will be added once an interpreter records it.",
    note:"In a serious emergency call 123 or use the Centro de Relevo. This app does not replace the authorities.",
    reset:"Clear settings",skip:"Skip to content",mic:"Dictate with your voice",micOn:"Listening…",micErr:"I could not use the microphone. Check the browser permission.",
    flash:"ALERT",flashSub:"Check the screen",
    brT:"Braille",brPage:"⠃ Convert this page to braille",brLast:"⠃ Convert Neuro Cian's last reply to braille",brSel:"(If you select some text first, only that text is converted.)",brCopy:"Copy",brTxt:"Download braille (.txt)",brBrf:"Download for braille embosser (.brf)",brNone:"I found no text to convert.",brNote:"This is basic Spanish braille, uncontracted. Before embossing it, have a braille reader or INCI check it. If you use a screen reader or braille display you do not need it: they already work with this page.",brInci:"INCI: National Institute for the Blind",brBox:"Braille text",brCopied:"Copied"}
  };
  function lg(){var l=(H.lang||navigator.language||"es").slice(0,2).toLowerCase();return l==="es"?"es":"en"}
  function T(){return TXT[lg()]}
  function bcp(){var l=(H.lang||"es").slice(0,2).toLowerCase();return {es:"es-CO",en:"en-US",zh:"zh-CN",ar:"ar-SA",ru:"ru-RU"}[l]||"es-CO"}

  /* ---------- estilos ---------- */
  var css=D.createElement("style");css.textContent=
  "#a11y-root{position:fixed;left:12px;bottom:12px;z-index:2147483000;font-family:system-ui,Segoe UI,Arial,sans-serif;line-height:1.35}"+
  "#a11y-fab{width:52px;height:52px;border-radius:50%;border:3px solid #fff;background:#0b3d91;color:#fff;font-size:26px;cursor:pointer;box-shadow:0 3px 14px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}"+
  "#a11y-fab:focus-visible,#a11y-panel button:focus-visible,#a11y-panel a:focus-visible,#a11y-panel input:focus-visible,.a11y-skip:focus{outline:4px solid #ffbf00;outline-offset:2px}"+
  "#a11y-panel{position:absolute;left:0;bottom:62px;width:min(92vw,380px);max-height:76vh;overflow:auto;background:#fff;color:#111;border:3px solid #0b3d91;border-radius:16px;padding:14px;box-shadow:0 8px 30px rgba(0,0,0,.4);font-size:16px}"+
  "#a11y-panel[hidden]{display:none}"+
  "#a11y-panel h2{margin:0 0 8px;font-size:1.15em}#a11y-panel h3{margin:14px 0 6px;font-size:1em;color:#0b3d91}"+
  "#a11y-panel button,.a11y-btn{font:inherit;padding:10px 12px;border-radius:10px;border:2px solid #0b3d91;background:#eef3ff;color:#0b3d91;cursor:pointer;margin:3px 4px 3px 0;min-height:44px}"+
  "#a11y-panel button[aria-pressed=true]{background:#0b3d91;color:#fff}"+
  "#a11y-panel a{color:#0b3d91;display:block;margin:6px 0;font-weight:600}"+
  "#a11y-panel p{margin:6px 0;font-size:.92em}#a11y-panel label{display:block;margin:6px 0}"+
  "#a11y-panel video{width:100%;border-radius:10px;margin-top:6px;background:#000}"+
  ".a11y-skip{position:fixed;left:8px;top:-60px;z-index:2147483001;background:#fff;color:#000;padding:10px 14px;border:3px solid #0b3d91;border-radius:8px;font-weight:700}.a11y-skip:focus{top:8px}"+
  ".a11y-mic{font-size:20px;padding:6px 10px;border-radius:10px;border:2px solid #0b3d91;background:#fff;cursor:pointer;margin-left:6px;vertical-align:middle;min-width:44px;min-height:44px}"+
  ".a11y-mic.on{background:#c62828;color:#fff;border-color:#c62828}"+
  "#a11y-flash{position:fixed;inset:0;z-index:2147483600;display:none;align-items:center;justify-content:center;flex-direction:column;color:#fff;font:900 clamp(42px,12vw,110px)/1.1 system-ui,sans-serif;text-align:center;animation:a11yf 1.2s steps(1) infinite}"+
  "#a11y-flash small{font-size:.28em;font-weight:700;margin-top:10px}"+
  "@keyframes a11yf{0%{background:#b71c1c}50%{background:#fff;color:#b71c1c}}"+
  "html.a11y-rm *,html.a11y-rm *::before,html.a11y-rm *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}"+
  "html.a11y-hc,html.a11y-hc body{background:#000!important;color:#fff!important}"+
  "html.a11y-hc *:not(img):not(video):not(canvas):not(svg):not(path):not(iframe):not(#a11y-root):not(#a11y-root *):not(#a11y-flash):not(#a11y-flash *){background:#000!important;background-image:none!important;color:#fff!important;border-color:#fff!important;text-shadow:none!important;box-shadow:none!important}"+
  "html.a11y-hc a{color:#ffeb3b!important;text-decoration:underline!important}"+
  "html.a11y-hc button,html.a11y-hc .chip,html.a11y-hc [role=button],html.a11y-hc input,html.a11y-hc textarea,html.a11y-hc select{border:2px solid #fff!important}"+
  "html.a11y-hc button:not(#a11y-fab){background:#ffeb3b!important;color:#000!important;font-weight:700!important}"+
  "html.a11y-hc *:focus-visible{outline:4px solid #00e5ff!important;outline-offset:2px}"+
  "html.a11y-hc #a11y-panel,html.a11y-hc #a11y-panel *{background:#fff!important;color:#000!important}"+
  "html.a11y-hc #a11y-panel button[aria-pressed=true]{background:#0b3d91!important;color:#fff!important}";
  D.head.appendChild(css);

  /* ---------- ajustes ---------- */
  function applyZoom(){var p=SIZES[S.size||0]||100;D.body&&(D.body.style.zoom=p===100?"":(p/100));
    var r=D.getElementById("a11y-root");if(r)r.style.zoom=p===100?"":String(1/(p/100))}
  function apply(){H.classList.toggle("a11y-hc",!!S.hc);H.classList.toggle("a11y-rm",!!S.rm);H.classList.toggle("a11y-deaf",!!S.deaf);applyZoom();captions()}
  function save(){lsSet(S)}

  /* ---------- subtítulos ---------- */
  function captions(){
    var vs=D.querySelectorAll("video");
    for(var i=0;i<vs.length;i++){var tt=vs[i].textTracks;for(var j=0;j<tt.length;j++){
      if(tt[j].kind==="captions"||tt[j].kind==="subtitles"){try{tt[j].mode=S.deaf?"showing":"disabled"}catch(e){}}}}
  }

  /* ---------- voz: leer ---------- */
  var reading=false;
  function pickVoice(l){var vs=(window.speechSynthesis&&speechSynthesis.getVoices())||[];
    var p=l.slice(0,2);var m=vs.filter(function(v){return v.lang&&v.lang.toLowerCase().indexOf(p)===0});
    return m.filter(function(v){return v.lang.toLowerCase()===l.toLowerCase()})[0]||m[0]||null}
  function speakText(text,onend){
    if(!window.speechSynthesis||!text)return;
    speechSynthesis.cancel();
    var parts=text.replace(/\s+/g," ").match(/[^.!?:;\n]+[.!?:;]?/g)||[text],chunks=[],cur="";
    parts.forEach(function(s){if((cur+s).length>170){if(cur)chunks.push(cur);cur=s}else cur+=s});if(cur)chunks.push(cur);
    var i=0,l=bcp();reading=true;
    (function next(){
      if(!reading||i>=chunks.length){reading=false;updateRead();onend&&onend();return}
      var u=new SpeechSynthesisUtterance(chunks[i++].trim());u.lang=l;var v=pickVoice(l);if(v)u.voice=v;u.rate=S.rate||1;
      u.onend=next;u.onerror=function(){reading=false;updateRead()};speechSynthesis.speak(u);
    })();
    updateRead();
  }
  function stopRead(){reading=false;try{speechSynthesis.cancel()}catch(e){}updateRead()}
  function pageText(){
    var root=D.querySelector("main")||D.body,out=[];
    var w=D.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      var p=n.parentNode;if(!p||!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;
      var tag=p.nodeName;if(/SCRIPT|STYLE|NOSCRIPT|TEXTAREA|OPTION/.test(tag))return NodeFilter.FILTER_REJECT;
      if(p.closest&&p.closest("#a11y-root,.a11y-skip,[hidden],[aria-hidden=true]"))return NodeFilter.FILTER_REJECT;
      var cs=getComputedStyle(p);if(cs.display==="none"||cs.visibility==="hidden")return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT}});
    var n;while((n=w.nextNode())){out.push(n.nodeValue.trim());if(out.join(" ").length>9000)break}
    return out.join(". ")
  }
  function nodeText(n){var c=n.cloneNode(true);var b=c.querySelectorAll("button,.sp,.src");for(var i=0;i<b.length;i++)b[i].remove();return (c.textContent||"").trim()}

  /* respuestas del chat: leer automáticamente */
  function isBot(n){if(!n.classList)return false;var c=n.classList;
    return (c.contains("m")&&c.contains("a"))||(c.contains("m1")&&c.contains("a"))||(c.contains("msg")&&(c.contains("bot")||c.contains("a")))}
  var mo=new MutationObserver(function(ms){
    if(!S.auto||S.deaf)return;
    ms.forEach(function(m){m.addedNodes&&m.addedNodes.forEach(function(n){
      if(n.nodeType===1&&isBot(n)){setTimeout(function(){var t=nodeText(n);if(t&&t.length>2)speakText(t)},350)}})})});


  /* ---------- braille (español, sin contracciones) ---------- */
  var BL={a:"⠁",b:"⠃",c:"⠉",d:"⠙",e:"⠑",f:"⠋",g:"⠛",h:"⠓",i:"⠊",j:"⠚",k:"⠅",l:"⠇",m:"⠍",n:"⠝",o:"⠕",p:"⠏",q:"⠟",r:"⠗",s:"⠎",t:"⠞",u:"⠥",v:"⠧",w:"⠺",x:"⠭",y:"⠽",z:"⠵","ñ":"⠻","á":"⠷","é":"⠮","í":"⠌","ó":"⠬","ú":"⠾","ü":"⠳"};
  var BN={0:"⠚",1:"⠁",2:"⠃",3:"⠉",4:"⠙",5:"⠑",6:"⠋",7:"⠛",8:"⠓",9:"⠊"};
  var BP={",":"⠂",";":"⠆",":":"⠒",".":"⠲","¿":"⠢","?":"⠢","¡":"⠖","!":"⠖","-":"⠤","–":"⠤","—":"⠤","\"":"⠦","“":"⠦","”":"⠴","«":"⠦","»":"⠴","(":"⠣",")":"⠜","'":"⠄","…":"⠲⠲⠲"};
  function toBraille(txt){
    var out="",inNum=false;txt=txt.replace(/\u00a0/g," ");
    var words=txt.split(/(\s+)/);
    words.forEach(function(w){
      if(/^\s+$/.test(w)){out+=w;inNum=false;return}
      var letters=w.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g,"");
      var allCaps=letters.length>1&&letters===letters.toUpperCase()&&letters!==letters.toLowerCase();
      var capDone=false;inNum=false;
      for(var i=0;i<w.length;i++){
        var ch=w[i],lo=ch.toLowerCase();
        if(BL[lo]){
          if(ch!==lo){if(allCaps){if(!capDone){out+="⠠⠠";capDone=true}}else out+="⠠"}
          out+=BL[lo];inNum=false;
        }else if(/[0-9]/.test(ch)){if(!inNum){out+="⠼";inNum=true}out+=BN[ch]}
        else if(BP[ch]){out+=BP[ch];if(ch!==","&&ch!==".")inNum=false}
        /* otros símbolos y emojis: se omiten */
      }
    });
    return out;
  }
  var NAB=" A1B'K2L@CIF/MSP\"E3H9O6R^DJG>NTQ,*5<-U8V.%[$+X!&;:4\\0Z7(_?W]#Y)=";
  function toBRF(br){var o="";for(var i=0;i<br.length;i++){var c=br.charCodeAt(i);
      if(c>=0x2800&&c<=0x283F)o+=NAB.charAt(c-0x2800);else o+=(br[i]==="\n"?"\n":(br[i]===" "?" ":""));}return o}
  function wrap(text,n){var lines=[];text.split("\n").forEach(function(par){var cur="";par.split(" ").forEach(function(w){
      while(w.length>n){if(cur){lines.push(cur);cur=""}lines.push(w.slice(0,n));w=w.slice(n)}
      if((cur+" "+w).trim().length>n){lines.push(cur);cur=w}else cur=(cur+" "+w).trim()});lines.push(cur)});return lines.join("\n")}
  function dl(name,content,mime){var b=new Blob([content],{type:mime||"text/plain;charset=utf-8"}),a=D.createElement("a");
    a.href=URL.createObjectURL(b);a.download=name;D.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
  function lastBot(){var l=D.getElementById("log");if(!l)return"";var m=l.querySelectorAll(".m.a,.m1.a,.msg.bot");return m.length?nodeText(m[m.length-1]):""}
  function selText(){try{return String(getSelection()||"").trim()}catch(e){return""}}

  /* ---------- aviso con luz (sordos) ---------- */
  var fl;
  function flash(msg){
    if(!S.deaf)return;
    if(!fl){fl=D.createElement("div");fl.id="a11y-flash";fl.setAttribute("role","alert");fl.addEventListener("click",function(){fl.style.display="none"});D.body.appendChild(fl)}
    fl.innerHTML="";var a=D.createElement("div");a.textContent=msg||T().flash;var b=D.createElement("small");b.textContent=T().flashSub;fl.appendChild(a);fl.appendChild(b);
    fl.style.display="flex";if(navigator.vibrate)try{navigator.vibrate([400,200,400,200,400])}catch(e){}
    setTimeout(function(){if(fl)fl.style.display="none"},6000);
  }

  /* ---------- panel ---------- */
  var root,panel,fab;
  function pageKey(){var p=location.pathname.toLowerCase();
    if(/derechos/.test(p))return"dh";if(/ecolog/.test(p))return"eco";if(/ciencia/.test(p))return"ciencia";if(/clima/.test(p))return"clima";if(/primeros/.test(p))return"pa";if(/alertas/.test(p))return"alertas";
    if(/cuentos|juegos/.test(p))return null;return"desahogo"}
  function el(tag,att,txt){var e=D.createElement(tag);if(att)for(var k in att)e.setAttribute(k,att[k]);if(txt!=null)e.textContent=txt;return e}
  function tog(label,key,after){
    var b=el("button",{type:"button","aria-pressed":S[key]?"true":"false"},label);
    b.addEventListener("click",function(){S[key]=!S[key];b.setAttribute("aria-pressed",S[key]?"true":"false");save();apply();after&&after()});return b}
  function build(){
    var t=T();panel.innerHTML="";
    panel.appendChild(el("h2",{id:"a11y-h"},t.title));
    /* visión */
    panel.appendChild(el("h3",null,t.vis));
    var row=el("div");row.appendChild(el("span",null,t.size+": "));
    var sm=el("button",{type:"button","aria-label":t.size+" −"},"A−"),sp=el("button",{type:"button","aria-label":t.size+" +"},"A+");
    sm.addEventListener("click",function(){S.size=Math.max(0,(S.size||0)-1);save();applyZoom()});
    sp.addEventListener("click",function(){S.size=Math.min(SIZES.length-1,(S.size||0)+1);save();applyZoom()});
    row.appendChild(sm);row.appendChild(sp);panel.appendChild(row);
    panel.appendChild(tog(t.contrast,"hc"));panel.appendChild(tog(t.motion,"rm"));
    var rb=el("button",{type:"button",id:"a11y-read"},t.read);rb.addEventListener("click",function(){reading?stopRead():speakText(pageText())});panel.appendChild(rb);
    panel.appendChild(tog(t.auto,"auto",function(){if(!S.auto)stopRead()}));
    var lb=el("label",null,t.speed+": ");var rg=el("input",{type:"range",min:"0.6",max:"1.6",step:"0.1",value:String(S.rate||1),"aria-label":t.speed});
    rg.addEventListener("input",function(){S.rate=+rg.value;save()});lb.appendChild(rg);panel.appendChild(lb);
    /* braille */
    panel.appendChild(el("h3",null,t.brT));
    var bo=el("textarea",{readonly:"",rows:"6",dir:"ltr","aria-label":t.brBox,style:"width:100%;font-size:22px;line-height:1.5;display:none;box-sizing:border-box"});
    var bar=el("div");bar.style.display="none";
    function showBr(txt){
      if(!txt){bo.style.display="block";bo.value="";bar.style.display="none";bo.setAttribute("aria-label",t.brNone);bo.value=t.brNone;return}
      var br=wrap(toBraille(txt.slice(0,6000)),38);bo.value=br;bo.style.display="block";bar.style.display="block";bo.setAttribute("aria-label",t.brBox);bo.__br=br}
    var b1=el("button",{type:"button"},t.brPage);b1.addEventListener("click",function(){showBr(selText()||pageText())});
    var b2=el("button",{type:"button"},t.brLast);b2.addEventListener("click",function(){showBr(selText()||lastBot())});
    panel.appendChild(b1);panel.appendChild(b2);panel.appendChild(el("p",null,t.brSel));panel.appendChild(bo);
    var c1=el("button",{type:"button"},t.brCopy),c2=el("button",{type:"button"},t.brTxt),c3=el("button",{type:"button"},t.brBrf);
    c1.addEventListener("click",function(){try{navigator.clipboard.writeText(bo.__br||"");c1.textContent=t.brCopied;setTimeout(function(){c1.textContent=t.brCopy},1500)}catch(e){bo.select();D.execCommand&&D.execCommand("copy")}});
    c2.addEventListener("click",function(){dl("neuro-cian-braille.txt",bo.__br||"")});
    c3.addEventListener("click",function(){dl("neuro-cian.brf",toBRF(bo.__br||""))});
    bar.appendChild(c1);bar.appendChild(c2);bar.appendChild(c3);panel.appendChild(bar);
    panel.appendChild(el("a",{href:"https://www.inci.gov.co",target:"_blank",rel:"noopener"},"⠃ "+t.brInci));
    panel.appendChild(el("p",null,t.brNote));
    /* sordos */
    panel.appendChild(el("h3",null,t.deafT));
    panel.appendChild(tog(t.deaf,"deaf",function(){if(S.deaf){stopRead();S.auto=false;save();build()}}));
    panel.appendChild(el("p",null,t.deafNote));
    panel.appendChild(el("h3",null,t.lsc));
    var a1=el("a",{href:"https://www.centroderelevo.gov.co",target:"_blank",rel:"noopener"},"🤟 "+t.lscRelay);panel.appendChild(a1);
    var a2=el("a",{href:"https://www.insor.gov.co",target:"_blank",rel:"noopener"},"🏛 "+t.lscInsor);panel.appendChild(a2);
    var key=pageKey(),box=el("div");panel.appendChild(box);
    if(key){var u="lsc-"+key+".mp4";
      fetch(u,{method:"HEAD",cache:"no-store"}).then(function(r){
        if(r.status===200&&+(r.headers.get("content-length")||1e6)>5000){
          box.appendChild(el("p",null,t.lscVid));var v=el("video",{controls:"",playsinline:"",preload:"metadata",src:u,"aria-label":t.lscVid});box.appendChild(v)}
        else box.appendChild(el("p",null,t.lscNone))}).catch(function(){box.appendChild(el("p",null,t.lscNone))})}
    panel.appendChild(el("p",null,t.note));
    var rs=el("button",{type:"button"},t.reset);rs.addEventListener("click",function(){S={};save();stopRead();apply();build()});panel.appendChild(rs);
    var cl=el("button",{type:"button"},t.close);cl.addEventListener("click",function(){toggle(false)});panel.appendChild(cl);
  }
  function updateRead(){var b=D.getElementById("a11y-read");if(b)b.textContent=reading?T().stop:T().read}
  function toggle(open){
    var show=open===undefined?panel.hidden:open;
    if(show){build();panel.hidden=false;fab.setAttribute("aria-expanded","true");var h=D.getElementById("a11y-h");h&&(h.tabIndex=-1,h.focus())}
    else{panel.hidden=true;fab.setAttribute("aria-expanded","false");fab.focus()}
  }

  /* ---------- auditoría: nombres para lectores de pantalla ---------- */
  function audit(){
    var t=T(),i,n;
    var imgs=D.querySelectorAll("img:not([alt])");
    for(i=0;i<imgs.length;i++){n=imgs[i];var c=n.closest("[aria-label]");n.setAttribute("alt",(c&&c.getAttribute("aria-label"))||"Neuro Cian")}
    var bs=D.querySelectorAll("button:not([aria-label]),[role=button]:not([aria-label])");
    for(i=0;i<bs.length;i++){n=bs[i];if(!(n.textContent||"").trim()&&n.title)n.setAttribute("aria-label",n.title)}
    var ins=D.querySelectorAll("input:not([type=hidden]):not([aria-label]):not([aria-labelledby]),textarea:not([aria-label]):not([aria-labelledby]),select:not([aria-label])");
    for(i=0;i<ins.length;i++){n=ins[i];
      if(n.id&&D.querySelector('label[for="'+n.id+'"]'))continue;if(n.closest("label"))continue;
      var nm=n.getAttribute("placeholder")||n.title||n.name||n.id;if(nm)n.setAttribute("aria-label",nm)}
    var vs=D.querySelectorAll("video:not([aria-label])");
    for(i=0;i<vs.length;i++){n=vs[i];var cap=n.parentNode&&n.parentNode.querySelector("p.note,p.sub");n.setAttribute("aria-label",(cap&&cap.textContent.trim())||"Video de Neuro Cian")}
    var lg2=D.querySelectorAll("#log:not([role])");for(i=0;i<lg2.length;i++){lg2[i].setAttribute("role","log")}
    mic();
  }
  var recog=null;
  function mic(){
    var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;
    var ids=["t","x_inp"];
    ids.forEach(function(id){var ta=D.getElementById(id);if(!ta||ta.__mic)return;ta.__mic=1;
      var b=el("button",{type:"button","class":"a11y-mic","aria-label":T().mic,title:T().mic},"🎤");
      ta.parentNode.insertBefore(b,ta.nextSibling);
      b.addEventListener("click",function(){
        if(recog){try{recog.stop()}catch(e){}recog=null;b.classList.remove("on");return}
        stopRead();var r=new SR();r.lang=bcp();r.interimResults=false;r.continuous=false;recog=r;b.classList.add("on");b.setAttribute("aria-label",T().micOn);
        r.onresult=function(ev){var txt="";for(var k=ev.resultIndex;k<ev.results.length;k++)txt+=ev.results[k][0].transcript;
          ta.value=(ta.value?ta.value+" ":"")+txt.trim();ta.dispatchEvent(new Event("input",{bubbles:true}));ta.focus()};
        r.onerror=function(){b.classList.remove("on");recog=null;b.setAttribute("aria-label",T().mic);alert&&0};
        r.onend=function(){b.classList.remove("on");recog=null;b.setAttribute("aria-label",T().mic)};
        try{r.start()}catch(e){b.classList.remove("on");recog=null}});
    });
  }

  /* ---------- montaje ---------- */
  function mount(){
    if(D.getElementById("a11y-root"))return;
    var main=D.querySelector("main,[role=main]")||D.querySelector("h1")||D.body;
    if(!main.id)main.id="a11y-main";if(main!==D.body&&main.tabIndex<0)main.tabIndex=-1;
    var sk=el("a",{href:"#"+main.id,"class":"a11y-skip"},T().skip);D.body.insertBefore(sk,D.body.firstChild);
    root=el("div",{id:"a11y-root"});
    fab=el("button",{id:"a11y-fab",type:"button","aria-label":T().fab,"aria-haspopup":"dialog","aria-expanded":"false",title:T().fab},"♿");
    panel=el("div",{id:"a11y-panel",role:"dialog","aria-labelledby":"a11y-h",hidden:""});
    root.appendChild(panel);root.appendChild(fab);D.body.appendChild(root);
    fab.addEventListener("click",function(){toggle()});
    D.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden)toggle(false)});
    apply();audit();
    var pend=0;new MutationObserver(function(){if(pend)return;pend=1;setTimeout(function(){pend=0;audit();captions()},400)}).observe(D.body,{childList:true,subtree:true});
    mo.observe(D.body,{childList:true,subtree:true});
    new MutationObserver(function(){var f=D.getElementById("a11y-fab");if(f)f.setAttribute("aria-label",T().fab)}).observe(H,{attributes:true,attributeFilter:["lang"]});
    D.addEventListener("loadedmetadata",captions,true);
  }
  window.A11Y={flash:flash,speak:speakText,stop:stopRead,state:function(){return S}};
  if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",mount);else mount();
})();
