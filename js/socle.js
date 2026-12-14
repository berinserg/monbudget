/* MonBudget — Socle Berinserg : fond figé sous les feuilles, glisser pour effacer */
/* Socle Berinserg : fond figé sous les feuilles + centre de notifications façon iPhone (glisser à gauche pour effacer) */
(function(){
var sx=0,sy=0,lx=0,ly=0,inS=null,sw=null;
function scr(el,hx,stop){for(;el&&el.nodeType===1&&el!==document.body;el=el.parentElement){var cs=getComputedStyle(el),o=hx?cs.overflowX:cs.overflowY;if((o==="auto"||o==="scroll")&&(hx?el.scrollWidth>el.clientWidth+1:el.scrollHeight>el.clientHeight+1))return el;if(el===stop)break}return null}
document.addEventListener("touchstart",function(e){if(e.touches.length>1)return;var t=e.touches[0],g=e.target;sx=lx=t.clientX;sy=ly=t.clientY;sw=null;
 inS=document.querySelector(".sheet")?((g.closest&&g.closest(".sheet"))||"out"):null;
 var it=inS&&g.closest&&g.closest(".nfi");if(it&&!g.closest("input,select,textarea"))sw={it:it,dx:0,lock:0,t:Date.now()}},{passive:true});
document.addEventListener("touchmove",function(e){if(!inS||e.touches.length>1)return;var t=e.touches[0],dx=t.clientX-lx,dy=t.clientY-ly,ax=t.clientX-sx,ay=t.clientY-sy;lx=t.clientX;ly=t.clientY;
 if(sw&&!sw.lock){if(Math.abs(ax)>8&&Math.abs(ax)>Math.abs(ay)*1.2){sw.lock=1;sw.it.style.transition="none"}else if(Math.abs(ay)>8)sw=null}
 if(sw&&sw.lock){e.preventDefault();sw.dx=ax<0?ax:ax/4;sw.it.style.transform="translateX("+sw.dx+"px)";sw.it.style.opacity=String(Math.max(.3,1+Math.min(0,sw.dx)/280));return}
 if(inS==="out"){e.preventDefault();return}
 var g=e.target;if(g.closest&&g.closest("input[type=range]"))return;
 var hx=Math.abs(ax)>Math.abs(ay),el=scr(g,hx,inS);if(!el){e.preventDefault();return}
 if(hx?((dx>0&&el.scrollLeft<=0)||(dx<0&&el.scrollLeft+el.clientWidth>=el.scrollWidth-1)):((dy>0&&el.scrollTop<=0)||(dy<0&&el.scrollTop+el.clientHeight>=el.scrollHeight-1)))e.preventDefault()},{passive:false});
function swEnd(){var s=sw;sw=null;if(!s||!s.lock)return;var it=s.it,fast=s.dx<-40&&Date.now()-s.t<260;it.style.transition="transform .22s cubic-bezier(.2,.8,.2,1),opacity .22s";
 if(s.dx<-100||fast){it.style.transform="translateX(-115%)";it.style.opacity="0";
  setTimeout(function(){var h=it.offsetHeight;it.style.overflow="hidden";it.style.height=h+"px";void it.offsetHeight;it.style.transition="height .2s ease,margin .2s ease,padding .2s ease";it.style.height="0";it.style.marginBottom="0";it.style.paddingTop="0";it.style.paddingBottom="0";
   setTimeout(function(){var b=it.querySelector("[data-nf=del],.nfd");if(b)b.click()},200)},200)}
 else{it.style.transform="";it.style.opacity=""}}
document.addEventListener("touchend",swEnd,{passive:true});document.addEventListener("touchcancel",swEnd,{passive:true});
})();
