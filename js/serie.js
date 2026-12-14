/* MonBudget — Série de saisie (avec joker) */
/* ===== 1.4 : idées reprises de Curio ===== */
function isoD(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
/* M1 : série de saisie (un joker par semaine, comme Curio) */
function logDay(v){var n=new Date();if(S.cur!==mk(n))return;var s=SET();s.logs=s.logs||{};s.logs[isoD(n)]=v||1;var ks=Object.keys(s.logs).sort();while(ks.length>90)delete s.logs[ks.shift()]}
function logged(){var L={},s=SET().logs||{};Object.keys(s).forEach(function(k){L[k]=1});var n=new Date();[mk(n),pkey(mk(n))].forEach(function(k){var m=k===S.cur?{items:S.items,buys:S.buys}:(S.m&&S.m[k]);if(!m)return;var a=k.split("-");(m.items||[]).forEach(function(i){if(i.type==="var"&&i.amount>0&&i.day)L[isoD(new Date(+a[0],+a[1]-1,i.day))]=1});(m.buys||[]).forEach(function(b){if(b.day)L[isoD(new Date(+a[0],+a[1]-1,b.day))]=1})});return L}
function wkKey(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()-((d.getDay()+6)%7));return isoD(x)}
function streak(){var L=logged(),d=new Date(),n=0,used={},today=isoD(d),jk=true;
 for(var i=0;i<400;i++){var k=isoD(d);if(L[k])n++;else if(k!==today){var w=wkKey(d);if(!used[w]&&n>0){used[w]=1}else break}d.setDate(d.getDate()-1)}
 return{n:n,today:!!L[today],joker:!used[wkKey(new Date())]}}
function noSpend(){logDay(2);save();render();toast("Journée notée : rien dépensé")}
var FLAME='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.8 1.3 2.8 2.5 3C11 9 11 6 12 3z"/></svg>';
function stkH(){if(S.cur!==mk(new Date()))return"";var s=streak();
 return '<div class="stk"><span class="stkp'+(s.n?" hot":"")+'">'+FLAME+(s.n?s.n+' jour'+(s.n>1?'s':'')+' d’affilée':'Lance ta série')+'</span><span class="mut stkt">'+(s.today?'Aujourd’hui est noté':s.n?'Note aujourd’hui pour continuer':'Note une dépense chaque jour')+(s.joker&&s.n?' · 1 joker':'')+'</span>'+(s.today?'':'<button class="x stkb" onclick="noSpend()">Rien dépensé aujourd’hui</button>')+'</div>'}
