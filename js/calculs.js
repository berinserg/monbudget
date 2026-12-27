/* MonBudget — Calculs : totaux, reste libre, achats, paiements en plusieurs fois */
function sum(t){return S.items.filter(function(i){return i.type===t}).reduce(function(a,i){return a+est(i)},0)}
/* Euros sans les centimes (résumé de l'accueil) */
function eurR(n){return hideOn()?"••••":eur0(n)}
function eur(n){if(hideOn())return"••••";var s=Math.abs(n).toLocaleString("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:2}).replace(/\u202f/g,"\u00a0");return n<0?"−\u00a0"+s:s}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function totals(){var inc=sum("income"),dep=sum("fixed")+sum("sub")+sum("klarna")+sum("var")-shopV(S.items),proj=S.projects.reduce(function(a,p){return a+p.monthly},0);var sp=split(S.items);return{inc:inc,reg:sp.reg,pon:sp.pon,rem:sp.rem,pend:sp.pend,earn:sp.reg+sp.pon,dep:dep,proj:proj,free:inc-dep,shop:S.shop||0,spent:spent(),left:fromOn(S.cur)?Math.round((endBal({start:S.start,items:S.items,buys:S.buys},S.cur)-proj)*100)/100:inc-dep-proj-spent()}}
function num(v){var n=parseFloat(v);return isNaN(n)?0:n}
/* Montant effacé sur une ligne existante : l'ancien montant revient */
function mtVide(v){if(String(v).trim()!=="")return false;render();toast("Indique un montant");return true}
function upd(id,v){if(mtVide(v))return;S.items.forEach(function(i){if(i.id===id)i.amount=num(v)});save();render()}
function shopV(items){return(items||[]).reduce(function(a,i){return a+(i.type==="var"&&i.cat==="Shopping"&&i.amount>0?est(i):0)},0)}
function catSpent(c){var x=0;S.items.forEach(function(i){if(i.type!=="income"&&i.type!=="klarna"&&i.cat===c&&i.amount>0)x+=est(i)});if(c==="Shopping")x+=S.buys.reduce(function(a,b){return a+b.amount},0);return Math.round(x*100)/100}
function varSpent(c){var x=0;S.items.forEach(function(i){if(i.type==="var"&&i.cat===c&&i.amount>0)x+=est(i)});if(c==="Shopping")x+=S.buys.reduce(function(a,b){return a+b.amount},0);return Math.round(x*100)/100}
function spent(){return S.buys.reduce(function(a,b){return a+b.amount},0)+shopV(S.items)}
function endM(n){var d=new Date();d.setMonth(d.getMonth()+n-1);return d.toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}
function klInfo(i){return '<br><span class="mut">Reste <input class="d" type="number" value="'+(i.left||0)+'" onchange="updL(\''+i.id+'\',this.value)"> paiements'+(i.left>0?' · fini en '+endM(i.left):'')+'</span>'}
function updD(id,v){S.items.forEach(function(i){if(i.id===id)i.day=Math.round(num(v))||0});save();render()}
function updL(id,v){S.items.forEach(function(i){if(i.id===id)i.left=Math.max(0,Math.round(num(v)))});save();render()}
function updStart(v){S.start=num(v);save();render()}
