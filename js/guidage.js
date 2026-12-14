/* MonBudget — Guidage : met en avant la case suivante */
/* Guidage : met en avant la case suivante et y amène l'écran */
function nxClr(){[].slice.call(document.querySelectorAll(".nx")).forEach(function(e){e.classList.remove("nx")})}
function nxGo(e,foc){if(!e)return;nxClr();e.classList.add("nx");try{e.scrollIntoView({behavior:"smooth",block:"center"})}catch(x){}if(foc){try{e.focus();if(e.tagName==="INPUT"&&e.select)e.select()}catch(x){}}}
function nxSolde(){var d=document.getElementById("solde-c");if(d&&d.tagName==="DETAILS"){d.open=true;FO.solde=true}var e=document.getElementById("solde-in");nxGo(e,true)}
function nxNext(el,enter){var f=el.closest&&el.closest(".add");if(!f)return;var L=[].slice.call(f.querySelectorAll("input,select")).filter(function(x){return x.offsetParent!==null&&!x.getAttribute("data-o")}),t=null,i;for(i=0;i<L.length;i++){if(L[i].value===""){t=L[i];break}}if(!t)t=f.querySelector("button.pl");nxGo(t,!!enter&&!!t&&t.tagName==="INPUT")}
function nxDet(){var d=document.querySelector(".det");if(!d)return;var L=[].slice.call(d.querySelectorAll("input,select")).filter(function(x){return x.offsetParent!==null&&x.value===""});if(L[0])nxGo(L[0],false)}
function nxQuick(){var b=document.querySelector(".qbig");if(!b)return;var c=b.parentNode.querySelector(".chips");nxGo(c)}
function nxQBtn(){var b=document.querySelector(".qbig");if(!b)return;nxGo(b.parentNode.querySelector(".add button"))}
function nxProj(){var d=document.querySelector(".pj .det");if(!d)return;var t=d.querySelector('input[onchange*="target"]'),dt=d.querySelector('input[onchange*="updPd"]');if(t&&!(+t.value>0))nxGo(t,false);else if(dt&&!dt.value)nxGo(dt,false)}
document.addEventListener("change",function(e){var t=e.target;if(!t||!t.closest)return;if(t.id==="qm"){if(t.value)setTimeout(nxQuick,60);return}if(t.closest(".add"))setTimeout(function(){nxNext(t,false)},60)});
document.addEventListener("keydown",function(e){var t=e.target;if(e.key==="Enter"&&t&&t.tagName==="INPUT"&&t.closest&&t.closest(".add")){e.preventDefault();nxNext(t,true)}});
