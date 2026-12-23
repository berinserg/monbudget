/* MonBudget — Prévision : mois à venir et dépenses du quotidien estimées.
   L'estimation ne touche jamais aux données enregistrées : elle est seulement retirée des montants affichés pour l'avenir. */
var PVI=1,PVE=false;
function dqOf(m){var q=0;(m.items||[]).forEach(function(i){if(i.type==="var"&&i.amount>0)q+=est(i)});(m.buys||[]).forEach(function(b){q+=b.amount||0});return q}
/* {v : montant par mois, src : "toi" | "mois" (mois passés) | "cours" (mois en cours prolongé)} ou null si on ne sait pas encore */
function dqGet(){var s=SET().dq,now=mk(new Date()),r=function(x){return Math.round(x/10)*10};if(typeof s==="number"&&s>=0)return{v:s,src:"toi"};
 var l=Object.keys(S.m||{}).sort().filter(function(k){return k<now&&!S.m[k].proj&&dqOf(S.m[k])>0}).slice(-3);
 if(l.length)return{v:r(l.reduce(function(a,k){return a+dqOf(S.m[k])},0)/l.length),src:"mois",n:l.length};
 var m=now===S.cur?S:S.m[now],d=new Date().getDate(),f=fromOn(now)?S.from.d:1,n=d-f+1,q=m?dqOf(m):0;
 if(n>=10&&q>0)return{v:r(q/n*dim(now)),src:"cours"};return null}
/* Part à retirer pour le mois k : own = ce mois-là, cum = depuis aujourd'hui jusqu'à la fin de ce mois */
function dqAdj(k){var g=dqGet(),now=mk(new Date()),o={own:0,cum:0,g:g};if(!g||k<now)return o;snap();var x=now,c=0,own=0,m;
 for(var n=0;n<14;n++){if(x===now)own=g.v*(dim(now)-new Date().getDate())/dim(now);
  else{m=x===S.cur?S:ensure(x);own=Math.max(0,g.v-dqOf(m));var M=S.m[x];if(!carryOn()||(M&&M.proj&&(x===S.cur?S.start:M.start)!==M.gs))c=0}
  c+=own;if(x===k)break;x=calShift(x,1)}
 o.own=Math.round(own*100)/100;o.cum=Math.round(c*100)/100;return o}
function eur0(n){var s=Math.abs(Math.round(n)).toLocaleString("fr-FR").replace(/\u202f/g,"\u00a0")+"\u00a0€";return Math.round(n)<0?"−\u00a0"+s:s}
function deM(n){return(/^[aeiouâéo]/.test(n)?"d’":"de ")+n}
function pvData(){snap();var now=mk(new Date()),L=[];for(var i=0;i<12;i++){var k=calShift(now,i),m=i?ensure(k):S.m[k];if(!m)continue;var a=dqAdj(k);L.push({k:k,i:i,end:endBal(m,k)-a.cum,left:mleft(m,k).left-a.own})}return L}
function pvN(k){return MON[+k.split("-")[1]-1]}
function goPrev(k){go(k,1);tab(0)}
function prevCard(){if(S.cur!==mk(new Date()))return"";
 if(!S.items.some(function(x){return x.amount>0}))return '<div class="card"><h2>Tes prochains mois</h2><div class="mut" style="margin-top:6px">Ajoute tes revenus et tes charges : tu verras combien il te restera chaque mois.</div><button class="ebtn" onclick="goB(\'income\')">Ajouter mes revenus</button></div>';
 return '<div class="card" id="pvc">'+pvBody()+'</div>'}
function pvBody(){var L=pvData(),x=L[Math.min(PVI,L.length-1)],mx=1;L.forEach(function(y){if(y.end>mx)mx=y.end});
 return '<h2>Tes prochains mois</h2><div id="pvx">'+pvTop(x)+'</div><div class="pva" id="pva" role="group" aria-label="Choisir un mois">'+L.map(function(y,i){return '<button class="'+(i===PVI?"on":"")+(y.end<0?" neg":"")+'" onclick="pvSel('+i+')" aria-pressed="'+(i===PVI)+'" aria-label="'+esc(mfull(y.k))+' : '+eur0(y.end)+'"><span><i style="height:'+(y.end>0?16+y.end/mx*84:12).toFixed(1)+'%"></i></span><b>'+pvN(y.k)[0].toUpperCase()+'</b></button>'}).join("")+'</div><div id="pvd">'+pvDet(x)+'</div>'+pvDq()}
function pvTop(x){return '<div class="mut" style="margin-top:2px">Sur ton compte, fin '+pvN(x.k)+'</div><div class="big'+(x.end<0?" bad":"")+'" id="pvb">'+eur0(x.end)+'</div>'}
function pvDet(x){var n=pvN(x.k);return '<div class="row"><span class="n">Reste libre en '+n+'</span><b class="'+(x.left<0?"bad":"")+'">'+eur0(x.left)+'</b></div><button class="fromb" onclick="'+(x.i?"goPrev('"+x.k+"')":"tab(0)")+'">Ouvrir '+n+'</button>'}
/* Dépenses du quotidien : retirées de la prévision, modifiables d'un appui */
function pvDq(){var g=dqGet(),inp='<div class="pvi"><input id="dq-in" type="number" inputmode="decimal" min="0" step="10" placeholder="€ par mois" aria-label="Dépenses du quotidien par mois" value="'+(g?g.v:"")+'"><button class="x" onclick="dqSet(document.getElementById(\'dq-in\').value)">Valider</button></div>';
 if(!g)return '<div class="pvq"><b>Combien dépenses-tu par mois au quotidien ?</b><div class="mut">Courses, sorties, transport… Sans ce montant, la prévision est trop haute.</div>'+inp+'</div>';
 var w=g.src==="toi"?"Montant choisi par toi":g.src==="mois"?(g.n>1?"D’après tes "+g.n+" derniers mois":"D’après le mois dernier"):"D’après ce mois-ci";
 return '<button class="pvl" onclick="PVE=!PVE;pvRe()" aria-expanded="'+PVE+'"><span>Quotidien déduit<small>'+w+'</small></span><b>'+eur0(g.v)+' / mois</b>'+ic(PVE?"up":"down",16)+'</button>'+(PVE?'<div class="pvq">'+inp+(g.src==="toi"?'<button class="ckm" onclick="dqSet(\'\')">Revenir au calcul automatique</button>':'')+'</div>':'')}
function pvRe(){var c=document.getElementById("pvc");if(c)c.innerHTML=pvBody()}
function dqSet(v){v=String(v).trim().replace(",",".");var n=parseFloat(v);if(v===""||isNaN(n)||n<0)delete SET().dq;else SET().dq=Math.round(n*100)/100;PVE=false;save();render()}
var pvT=0;
function pvSel(i){if(i===PVI)return;var L=pvData(),a=L[PVI],x=L[i],b=document.getElementById("pva");if(!x||!b)return;PVI=i;
 for(var j=0;j<b.children.length;j++){b.children[j].classList.toggle("on",j===i);b.children[j].setAttribute("aria-pressed",j===i)}
 var t=document.getElementById("pvx"),p=document.getElementById("pvb"),v0=p&&p._v!==undefined?p._v:a.end;t.innerHTML=pvTop(x);document.getElementById("pvd").innerHTML=pvDet(x);
 cancelAnimationFrame(pvT);if(calm())return;var e=document.getElementById("pvb"),s=0;pvT=requestAnimationFrame(function f(n){s=s||n;var q=Math.min(1,(n-s)/320),z=1-Math.pow(1-q,3);e._v=v0+(x.end-v0)*z;e.textContent=eur0(e._v);if(q<1&&e.isConnected)pvT=requestAnimationFrame(f)})}
/* Glisser le doigt sur les arches fait défiler les mois */
(function(){var g=null;
 document.addEventListener("touchstart",function(e){var b=e.target.closest&&e.target.closest("#pva");g=b&&e.touches.length===1?{b:b,x:e.touches[0].clientX,y:e.touches[0].clientY,l:0}:null},{passive:true});
 document.addEventListener("touchmove",function(e){if(!g)return;var t=e.touches[0];if(!g.l){if(Math.abs(t.clientY-g.y)>10){g=null;return}if(Math.abs(t.clientX-g.x)<8)return;g.l=1}
  if(e.cancelable)e.preventDefault();var r=g.b.getBoundingClientRect(),n=g.b.children.length;pvSel(Math.max(0,Math.min(n-1,Math.floor((t.clientX-r.left)/r.width*n))))},{passive:false});
 document.addEventListener("touchend",function(){g=null},{passive:true})})();
