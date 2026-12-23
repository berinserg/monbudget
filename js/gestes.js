/* MonBudget — Gestes : montant qui défile, dépense qui s'efface d'un glissement */
function calm(){return !!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)}
/* Montant qui défile : dans la page, data-cnt="nom" et data-v="montant". On compare au dernier montant vu, chiffre par chiffre.
   Si la carte est hors de l'écran, le défilement attend qu'elle revienne. */
var CNV={},CNO=null;
function cntAll(){if(CNO){CNO.disconnect();CNO=null}
 var L=document.querySelectorAll("#app [data-cnt]");for(var i=0;i<L.length;i++)cntOne(L[i])}
function cntOne(e){var k=e.getAttribute("data-cnt"),v=+e.getAttribute("data-v"),o=CNV[k],now={m:S.cur,v:v,h:hideOn()};
 if(!o||o.m!==S.cur||o.v===v||calm()||now.h||(typeof tour==="number"&&tour>=0)||!window.IntersectionObserver){CNV[k]=now;return}
 if(!CNO)CNO=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;if(CNO)CNO.unobserve(x.target);var t=x.target,q=t.getAttribute("data-cnt"),w=CNV[q],n=+t.getAttribute("data-v");CNV[q]={m:S.cur,v:n};if(w&&w.v!==n)cntRoll(t,w.v,n)})},{threshold:.6});
 CNO.observe(e)}
function cntRoll(e,from,to){var A=eur(from).replace(/\D/g,"").split("").reverse(),T=eur(to),B=T.split(""),nd=0,up=to>from,j=0,h="";
 B.forEach(function(c){if(/\d/.test(c))nd++});
 B.forEach(function(c){if(!/\d/.test(c)){h+="<span>"+(c==="\u00a0"?"&nbsp;":esc(c))+"</span>";return}
  var p=nd-1-j,a=A[p]===undefined?0:+A[p],b=+c,s=[a],x=a;j++;
  while(x!==b){x=(x+(up?1:9))%10;s.push(x)}
  if(!up)s.reverse();
  h+='<span class="od"><i data-f="'+(up?0:s.length-1)+'" data-t="'+(up?s.length-1:0)+'" style="transform:translateY(-'+(up?0:(s.length-1)*100/s.length)+'%);transition-delay:'+Math.min(p*30,120)+'ms">'+s.map(function(d){return "<b>"+d+"</b>"}).join("")+"</i></span>"});
 e.setAttribute("aria-label",T);e.innerHTML='<span aria-hidden="true" class="odw">'+h+"</span>";void e.offsetWidth;
 var L=e.querySelectorAll(".od>i");for(var i=0;i<L.length;i++)L[i].style.transform="translateY(-"+(+L[i].getAttribute("data-t"))*100/L[i].children.length+"%)";
 setTimeout(function(){if(e.isConnected){e.textContent=T;e.removeAttribute("aria-label")}},800)}
/* Dépense à glisser vers la gauche : le rouge apparaît, on relâche après un tiers de la ligne pour effacer (« Annuler » reste proposé) */
(function(){var g=null;
 function row(t){return t.closest&&t.closest("[data-swd]")}
 function put(x,ms){var r=g.r;r.style.setProperty("--sx",x+"px");r.classList.toggle("go",ms>0);r.classList.toggle("ok",-x>g.w*.33)}
 document.addEventListener("touchstart",function(e){if(e.touches.length>1||document.querySelector(".sheet:not(.fx-out)"))return;var r=row(e.target);if(!r||r._bye)return;g={r:r,x:e.touches[0].clientX,y:e.touches[0].clientY,w:r.clientWidth,dx:0,l:0,t:Date.now()}},{passive:true});
 document.addEventListener("touchmove",function(e){if(!g)return;var t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
  if(!g.l){if(Math.abs(dy)>9&&Math.abs(dy)>=Math.abs(dx)||dx>9||e.touches.length>1){g=null;return}if(dx>-9||-dx<Math.abs(dy)*1.3)return;g.l=1;g.x=t.clientX}
  e.preventDefault();g.dx=Math.min(0,t.clientX-g.x);put(g.dx,0)},{passive:false});
 function end(e){var q=g;if(!q)return;if(!q.l){g=null;return}
  var ok=e.type==="touchend"&&(-q.dx>q.w*.33||(q.dx<-40&&Date.now()-q.t<260)),r=q.r;
  put(ok?-q.w:0,1);g=null;
  if(!ok){setTimeout(function(){r.classList.remove("go","ok")},260);return}
  r._bye=1;setTimeout(function(){r.style.height=r.offsetHeight+"px";void r.offsetHeight;r.classList.add("bye");
   setTimeout(function(){var a=r.getAttribute("data-swd").split("|");if(a[0]==="b")delB(a[1]);else del(a[1])},calm()?0:200)},calm()?0:200)}
 document.addEventListener("touchend",end,{passive:true});document.addEventListener("touchcancel",end,{passive:true})})();
