/* MonBudget — Échéances : fréquences, calendrier des opérations, solde prévu */
var WD=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],MON=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],anim=false;
function kStep(c,d){if(c.wait>0){var w=Math.min(c.wait,d);c.wait-=w;d-=w}if(c.left>0&&d>0){c.left-=d;if(c.left<=0)return false}return true}
function kInfo(i){if(i.wait>0)return"Commence en "+endM(i.wait+1);if(i.left>0)return i.left+" mensualité"+(i.left>1?"s":"")+" restante"+(i.left>1?"s":"")+" · dernière en "+endM(i.left);return""}
function est(i){if(i.type==="klarna"&&i.wait>0)return 0;var a=i.amount,f=i.freq;if(i.type==="income"&&i.kind==="remb")return i.st==="r"?Math.round(a*100)/100:0;if(i.type==="income"){if(f==="w")a=a*52/12;else if(f==="d")a=a*365/12}else if(i.type==="fixed"||i.type==="sub"){if(f==="w")a=a*52/12;else if(f==="y")a=a/12;else if(f==="d")a=a*365/12}return Math.round(a*100)/100}
function dim(k){var a=k.split("-");return new Date(+a[0],+a[1],0).getDate()}
function occ(i,k){if(i.type==="klarna"&&i.wait>0)return[];var n=dim(k),f=i.freq||"m",a=k.split("-"),y=+a[0],m=+a[1],r=[],d;
 if(i.type==="var")return[i.day>0?Math.min(i.day,n):1];
 if(f==="d"){for(d=1;d<=n;d++)r.push(d);return r}
 if(f==="w"){if(i.wd==null)return r;for(d=1;d<=n;d++)if(new Date(y,m-1,d).getDay()===i.wd)r.push(d);return r}
 if(f==="y")return i.mo===m&&i.day>0?[Math.min(i.day,n)]:[];
 if(f==="u")return i.day>0?[Math.min(i.day,n)]:[];
 return i.day>0?[Math.min(i.day,n)]:(i.type==="income"?[]:[1])}
function evs(items,buys,k){var e=[];items.forEach(function(i){if(i.type==="income"&&i.kind==="remb"&&i.st!=="r")return;occ(i,k).forEach(function(d){var kd=i.type==="income"?ik(i):"";e.push({id:i.id,d:d,n:i.name,a:i.type==="income"?i.amount:-i.amount,t:i.type==="income"?(kd==="remb"?"rem":kd==="pon"?"pon":"in"):i.type==="var"?"man":"auto"})})});(buys||[]).forEach(function(b){e.push({id:b.id,buy:1,d:Math.max(1,b.day||1),n:b.name,a:-b.amount,t:"man"})});return e.sort(function(a,b){return a.d-b.d})}
function fromOn(k){return !!(S.from&&S.from.k===k)}
function skipEv(x,k){return fromOn(k)&&x.t!=="man"&&x.d<=S.from.d}
function endBal(m,k){var b=m.start||0;evs(m.items,m.buys,k).forEach(function(x){if(!skipEv(x,k))b+=x.a});return Math.round(b*100)/100}
function bal(){var k=S.cur,now=mk(new Date()),lim=k===now?new Date().getDate():99,b=S.start||0,r={start:b,inc:0,rem:0,auto:0,man:0,list:[]};evs(S.items,S.buys,k).forEach(function(x){if(x.d<=lim&&!skipEv(x,k)){b+=x.a;r.list.push(x);if(x.t==="auto")r.auto-=x.a;else if(x.t==="man")r.man-=x.a;else{r.inc+=x.a;if(x.t==="rem")r.rem+=x.a}}});r.now=Math.round(b*100)/100;return r}
function sched(i){var f=i.freq||"m";return f==="d"?"Tous les jours":f==="w"?"Chaque "+WD[i.wd]:f==="y"?"Chaque année le "+i.day+" "+MON[i.mo-1]:f==="u"?"Ponctuel · le "+i.day:"Tous les mois · le "+i.day}
function wdOpts(sel){return '<option value="">Jour de la semaine…</option>'+[1,2,3,4,5,6,0].map(function(d){return '<option value="'+d+'"'+(sel===d?" selected":"")+'>'+WD[d]+'</option>'}).join("")}
function moOpts(sel){return '<option value="">Mois…</option>'+MON.map(function(m,j){return '<option value="'+(j+1)+'"'+(sel===j+1?" selected":"")+'>'+m+'</option>'}).join("")}
function fOpts(t){return t==="income"?[["m","Mensuel"],["w","Hebdomadaire"],["d","Quotidien"],["u","Ponctuel"]]:[["m","Mensuel"],["w","Hebdomadaire"],["y","Annuel"],["d","Quotidien"]]}
function schedUI(i,q){var f=i.freq||"m",h='';
 if(i.type!=="klarna")h+='<div><label>Périodicité</label><select onchange="updF('+q+',this.value)">'+fOpts(i.type).map(function(x){return '<option value="'+x[0]+'"'+(f===x[0]?" selected":"")+'>'+x[1]+'</option>'}).join("")+'</select></div>';
 if(f==="w")h+='<div><label>Jour</label><select onchange="updWd('+q+',this.value)">'+wdOpts(i.wd)+'</select></div>';
 else if(f==="y")h+='<div><label>Mois</label><select onchange="updMo('+q+',this.value)">'+moOpts(i.mo)+'</select></div>';
 if(f!=="w"&&f!=="d")h+='<div><label>Jour du mois</label><input class="d" type="number" min="1" max="31" inputmode="numeric" value="'+(i.day||"")+'" onchange="updD('+q+',this.value)"></div>';
 return h}
function updWd(id,v){S.items.forEach(function(i){if(i.id===id)i.wd=v===""?null:+v});save();render();setTimeout(nxDet,120)}
function updMo(id,v){S.items.forEach(function(i){if(i.id===id)i.mo=v===""?0:+v});save();render();setTimeout(nxDet,120)}
function rowH(i){var o=ex===i.id,sc=i.type!=="var",q="'"+i.id+"'",f=i.freq||"m",ok=!sc||f==="d"||(f==="w"&&i.wd!=null)||(f==="y"&&i.mo&&i.day>0)||((f==="m"||f==="u")&&i.day>0);
 var sub=sc?'<br><button class="pill'+(ok?"":" warn")+'" onclick="tg('+q+')">'+(ok?sched(i):"À planifier : choisis le jour")+'</button>'+(ok&&i.type!=="income"&&(f==="w"||f==="y"||f==="d")?' <span class="mut">≈ '+eur(est(i))+' / mois</span>':''):'<br><span class="mut">'+(i.day?"le "+i.day:(i.cat&&i.cat!==i.name?esc(i.cat):""))+'</span>';
 var h='<div class="row"><span class="n"><span contenteditable="true" onblur="updN('+q+',this.textContent)">'+esc(i.name)+'</span>'+(i.type==="income"?kindTag(i):i.type==="klarna"&&i.app?' <span class="tag man">'+esc(i.app)+'</span>':'')+sub+(i.type==="klarna"&&kInfo(i)?'<br><span class="mut">'+kInfo(i)+'</span>':'')+'</span><input type="number" step="0.01" inputmode="decimal" value="'+i.amount+'" onchange="upd('+q+',this.value)"><button class="x" onclick="tg('+q+')" aria-label="Détails">'+ic(o?"up":"down",18)+'</button></div>';
 if(o)h+='<div class="det"><div class="dg">'+(i.type!=="klarna"?'<div><label>Catégorie</label>'+catSel(i)+'</div>':'')+(sc?schedUI(i,q):'<div><label>Jour</label><input class="d" type="number" min="1" max="31" inputmode="numeric" value="'+(i.day||"")+'" onchange="updD('+q+',this.value)"></div>')+(i.type==="klarna"?'<div><label>Paiements restants</label><input class="d" type="number" inputmode="numeric" value="'+(i.left||0)+'" onchange="updL('+q+',this.value)"></div>':'')+'</div>'+(i.type==="klarna"&&i.left>0?'<div class="mut">Dernier paiement : '+esc(endM(i.left))+'</div>':'')+'<button class="x" onclick="del('+q+')">Supprimer</button></div>';
 return h}
