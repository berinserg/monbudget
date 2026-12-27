/* MonBudget — Interface : toasts, annulation, palette, petits éléments communs */
var qa=false,COLS=["#007aff"];
function PAL(){var d=document.documentElement,t=d&&d.getAttribute?d.getAttribute("data-theme"):null,dk=t==="dark"||(t!=="light"&&window.matchMedia&&matchMedia("(prefers-color-scheme:dark)").matches);return dk?["#8C92F0","#7CC0F0","#6FD0BB","#EBCB7E","#F0A090","#CDBBF7","#E593BD","#E6E6EA","#A3ABBD"]:["#5B63D3","#4AA3E0","#3FB59D","#E0B04F","#E58A7B","#A98BEA","#D6709F","#2F2873","#9CA3B5"]}
var tt=0,UD=null;
function toastU(m,fn){UD=fn;var e=document.getElementById("ts");if(!e||!e.classList)return;e.innerHTML=esc(m)+' <button class="tu" onclick="undo()">Annuler</button>';e.classList.add("on","act");clearTimeout(tt);tt=setTimeout(function(){e.classList.remove("on","act");UD=null},5000)}
function undo(){var f=UD;UD=null;var e=document.getElementById("ts");if(e&&e.classList)e.classList.remove("on","act");if(f)f()}
function toast(m){var e=document.getElementById("ts");if(!e||!e.classList)return;e.textContent=m||"Enregistré";e.classList.remove("act");e.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){e.classList.remove("on")},1700)}
["gesturestart","gesturechange","gestureend"].forEach(function(e){document.addEventListener(e,function(ev){ev.preventDefault()},{passive:false})});
document.addEventListener("touchmove",function(ev){if(ev.touches&&ev.touches.length>1)ev.preventDefault()},{passive:false});
function sect(x){return '<div class="sect">'+x+'</div>'}
/* Choix entre 2 ou 3 valeurs (marge de sécurité dans Objectifs) */
function seg(cu,fn,list){return '<div class="seg" role="group">'+list.map(function(x){return '<button class="'+(x[0]===cu?"on":"")+'" onclick="'+fn+'(\''+x[0]+'\')">'+x[1]+'</button>'}).join("")+'</div>'}
/* Champ à remplir : contour rouge (retiré dès la saisie), message court, curseur dans le premier champ */
function need(ids,m){var L=ids.map(function(id){return document.getElementById(id)}).filter(Boolean);L.forEach(function(e){e.classList.add("err");e.setAttribute("aria-invalid","true")});toast(m);if(L[0])L[0].focus()}
document.addEventListener("input",function(ev){var e=ev.target;if(e.classList&&e.classList.contains("err")){e.classList.remove("err");e.removeAttribute("aria-invalid")}});
/* Interrupteurs : l'écran est redessiné après l'appui, on rejoue donc le glissé écrasé du bouton */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".sw");if(!b)return;var was=b.classList.contains("on"),nm=b.getAttribute("aria-label");
 setTimeout(function(){document.querySelectorAll(".sw").forEach(function(n){if(n.getAttribute("aria-label")===nm&&n.classList.contains("on")!==was)n.classList.add("sq")})},0)},true);
/* Action réussie : une petite pulsation sur l'élément concerné, une fois l'écran redessiné */
function winP(sel){var n=document.querySelector&&document.querySelector(sel);if(!n||!n.classList)return;var go=function(){n.classList.add("win")};
 /* Hors de l'écran : elle attend qu'on la voie */
 if(!window.IntersectionObserver)return go();var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();go()}},{threshold:.6});o.observe(n)}
