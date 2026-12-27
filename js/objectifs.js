/* MonBudget — Objectifs : projets d’épargne, plan, paliers */
function updPd(id,v){S.projects.forEach(function(p){if(p.id===id)p.date=v});save();render();setTimeout(nxProj,150)}
function need(p){if(!p.date||!(p.target>p.saved))return"";var n=new Date(),a=p.date.split("-"),m=(+a[0]-n.getFullYear())*12+(+a[1]-1-n.getMonth());if(m<1)m=1;var v=Math.ceil((p.target-p.saved)/m*100)/100;return '<div class="mut" style="margin-top:8px">Pour y arriver : '+eur(v)+' par mois pendant '+m+' mois. <button class="x" style="color:var(--pri);text-decoration:underline" onclick="updP(\''+p.id+'\',\'monthly\','+v+')">Appliquer</button></div>'}
function verseUI(p){return '<div class="add"><input id="v-'+p.id+'" type="number" inputmode="decimal" placeholder="€ (négatif pour retirer)"><button onclick="verse(\''+p.id+'\')">Verser</button></div>'+(p.hist||[]).slice(-3).reverse().map(function(x){return '<div class="row"><span class="n mut">'+x.d.split("-").reverse().join("/")+'</span><b>'+(x.a<0?'− ':'+ ')+eur(Math.abs(x.a))+'</b></div>'}).join("")}
function verse(id){var a=num(document.getElementById("v-"+id).value);if(!a)return need(["v-"+id],"Indique un montant");var B=mileBefore(id);S.projects.forEach(function(p){if(p.id===id){p.saved=num(p.saved)+a;(p.hist=p.hist||[]).push({d:new Date().toISOString().slice(0,10),a:a})}});mileAfter(B);save();render()}
function updCap(c,v){S.caps=S.caps||{};S.caps[c]=num(v);save();render()}
function mdate(mm){return new Date(new Date().getFullYear(),new Date().getMonth()+mm,1).toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}
function annualRes(){var n=new Date(),nm=n.getMonth(),fm=S.cur===mk(n)&&fromOn(S.cur),res=0,l=[];
 S.items.forEach(function(i){if((i.type!=="fixed"&&i.type!=="sub")||i.freq!=="y"||!(i.amount>0)||!(i.mo>=1))return;
  var m=((i.mo-1)-nm+12)%12;if(m===0&&i.day<=n.getDate())return;if(fm&&m===0)return;if(m>6)return;
  var ex=i.amount/Math.max(m,1)-(fm?0:i.amount/12);if(ex>0){res+=ex;l.push({n:i.name,a:i.amount,mo:i.mo})}});
 return{res:Math.round(res*100)/100,l:l}}
function planData(t){
 var n=new Date(),AR=annualRes(),avail=Math.max(0,t.left+t.proj-AR.res),mr=(S.set&&S.set.mrg>=0&&S.set.mrg<=50?S.set.mrg:20)/100,cap=Math.max(0,Math.floor(avail*(1-mr))),rem=cap;
 var gl=S.projects.map(function(p,j){return{p:p,j:j}}).filter(function(x){return x.p.target>x.p.saved}).sort(function(a,b){var da=a.p.date||"9999-99",db=b.p.date||"9999-99";return da<db?-1:da>db?1:a.j-b.j});
 var by={},goals=gl.map(function(x){var p=x.p,r=Math.round((p.target-p.saved)*100)/100,m=null,nd=0;
  if(p.date){var a=p.date.split("-");m=(+a[0]-n.getFullYear())*12+(+a[1]-1-n.getMonth());if(m<1)m=1;nd=Math.ceil(r/m*100)/100}else nd=p.monthly>0?p.monthly:0;
  var al=Math.floor(Math.min(nd,rem)*100)/100;rem=Math.round((rem-al)*100)/100;
  var st=nd<=0?"nodate":al>=nd-.005?"ok":al>0?"adj":"no",g={p:p,rest:r,months:m,need:nd,alloc:al,state:st,mm:al>0?Math.ceil(r/al):null};by[p.id]=g;return g});
 return{avail:avail,mr:mr,cap:cap,goals:goals,by:by,res:AR.res,rl:AR.l}}
function applyGoal(id){var P=planData(totals()),g=P.by[id];if(!g)return;g.p.monthly=Math.round(g.alloc*100)/100;save();render()}
function applyPlan(){var P=planData(totals());P.goals.forEach(function(g){g.p.monthly=Math.round(g.alloc*100)/100});save();render();winP(".hero.obj");toast("Plan appliqué")}
function setMrg(v){SET().mrg=+v;save();render()}
function planCard(t,P){
 var diff=P.goals.some(function(g){return Math.abs(g.alloc-(g.p.monthly||0))>.5});
 var h='<div class="card hero obj"><div class="ohd"><div><div class="mut">Tu peux mettre de côté ce mois‑ci</div><div class="big">'+eur(P.cap)+'</div><div class="mut">Ton reste libre avant épargne, moins '+(P.res>0?'ta réserve pour les charges annuelles et ':'')+Math.round(P.mr*100)+' % de marge de sécurité</div></div><img src="assets/cible.webp" width="400" height="401" alt=""></div>';
 h+='<div class="row"><span class="n">Déjà prévu pour tes objectifs</span><b>'+eur(t.proj)+'</b></div>'+(P.res>0?'<div class="row"><span class="n">Réserve charges annuelles</span><b>'+eur(P.res)+'</b></div><div class="mut" style="margin-top:4px">('+P.rl.map(function(x){return esc(x.n)+' ('+eur(x.a)+') en '+MON[x.mo-1]}).join(", ")+')</div>':'')+'<div class="row"><span class="n">Reste libre</span><b class="'+(t.left<0?"bad":"")+'">'+eur(t.left)+'</b></div>';
 if(t.proj>P.cap+.5)h+='<div class="mut" style="margin-top:10px;color:var(--warn);font-weight:600">Tu prévois d’épargner '+eur(t.proj)+', plus que ton plan ('+eur(P.cap)+'). Ça réduit ce que tu peux dépenser.</div>';
 if(diff)h+='<button class="pbtn" onclick="applyPlan()">Appliquer le plan</button>';
 h+='<details class="fold2"><summary>Marge de sécurité</summary><div class="mut" style="margin:6px 0 2px">La part de ton reste libre que tu gardes pour les imprévus</div>'+seg(String(Math.round(P.mr*100)),"setMrg",[["10","10 %"],["20","20 %"],["30","30 %"]])+'</details>';
 return h+'</div>'}
function projets(t){
 var P=planData(t),h=planCard(t,P)+sect("Tes objectifs");
 if(!S.projects.length)h+='<div class="card"><div class="mut">Crée un objectif (voyage, fonds de secours, voiture…) avec une date. Je calcule combien mettre de côté chaque mois et si c’est réaliste.</div></div>';
 S.projects.forEach(function(p){
  var g=P.by[p.id],q="'"+p.id+"'",o=ex===p.id,pc=p.target>0?Math.min(100,Math.round(p.saved/p.target*100)):0;
  var stt=!(p.target>0)?"new":p.saved>=p.target?"done":g.state,
   chip={ok:["in","Réaliste"],adj:["rem","À ajuster"],no:["bad","Hors de portée"],nodate:["auto","Date à choisir"],done:["in","Atteint"],"new":["auto","À définir"]}[stt],ap=g&&Math.abs(g.alloc-(p.monthly||0))<=.5,msg="";
  if(stt==="new")msg='Indique le montant de l’objectif et une date visée.';
  else if(stt==="done")msg='Objectif atteint.';
  else if(stt==="ok")msg='Mets <b>'+eur(g.alloc)+'</b> par mois'+(g.months?' pendant '+g.months+' mois, jusqu’en '+mdate(g.months):'');
  else if(stt==="adj")msg='Tu peux mettre <b>'+eur(g.alloc)+'</b> par mois : objectif atteint en '+mdate(g.mm)+(g.months?' au lieu de '+mdate(g.months):'')+'.';
  else if(stt==="no")msg='Plus de marge ce mois-ci pour cet objectif. Allège tes dépenses ou repousse la date.';
  else msg='Choisis une date visée pour que je calcule le montant.'+(p.monthly>0&&p.target>p.saved?' À '+eur(p.monthly)+' par mois : '+Math.ceil((p.target-p.saved)/p.monthly)+' mois.':'');
  h+='<div class="card pj"><button class="rfh" onclick="tg('+q+')" aria-expanded="'+(o?"true":"false")+'"><span class="rn"><b>'+esc(p.name)+'</b><span class="mut">'+(p.target>0?eur(p.saved)+' sur '+eur(p.target):'Objectif à définir')+'</span></span><span class="tag '+chip[0]+'">'+chip[1]+'</span><span class="rc">'+ic(o?"up":"down",18)+'</span></button>';
  if(p.target>0)h+='<div class="bar" style="margin-top:2px"><i style="width:'+pc+'%"></i></div>';
  h+='<div class="pjm">'+msg+((stt==="adj"||stt==="ok")&&!ap?' <button class="x pap" onclick="applyGoal('+q+')">Appliquer</button>':'')+((stt==="adj"||stt==="ok")&&ap?' <span class="mut">(Appliqué)</span>':'')+'</div>';
  if(o)h+='<div class="det"><div class="grid"><div><label>Objectif (€)</label><input type="number" inputmode="decimal" value="'+p.target+'" onchange="updP('+q+',\'target\',this.value)"></div><div><label>Par mois (€)</label><input type="number" inputmode="decimal" value="'+p.monthly+'" onchange="updP('+q+',\'monthly\',this.value)"></div><div><label>Déjà mis de côté (€)</label><input type="number" inputmode="decimal" value="'+p.saved+'" onchange="updP('+q+',\'saved\',this.value)"></div><div><label>Date visée</label><input type="month" value="'+(p.date||"")+'" onchange="updPd('+q+',this.value)"></div>'+(on("couple")?'<div><label>Part de l’autre (info)</label><input type="number" inputmode="decimal" value="'+(p.partner||0)+'" onchange="updP('+q+',\'partner\',this.value)"></div>':'')+'</div>'+verseUI(p)+'<button class="x" style="color:var(--bad);margin-top:8px" onclick="delP('+q+')">Supprimer cet objectif</button></div>';
  h+='</div>'});
 return h+fold('np','Nouvel objectif','<div class="add"><input id="pn" placeholder="Ex. vacances, fonds de secours…"><button onclick="addP()">'+ic("plus",20)+'</button></div>')}
/* M4 : fêter les paliers des objectifs (25, 50, 75, 100 %) */
function pLv(p){return p.target>0?Math.floor(Math.min(100,num(p.saved)/p.target*100)/25)*25:0}
function mileBefore(id){var r={};S.projects.forEach(function(p){if(p.id===id)r[p.id]=p.mile!==undefined?p.mile:pLv(p)});return r}
function mileAfter(B){S.projects.forEach(function(p){if(!(p.id in B))return;var lv=pLv(p),was=B[p.id];p.mile=lv;if(lv>was&&lv>=25)setTimeout(function(){cele(p,lv)},250)})}
function cele(p,lv){var o=document.createElement("div");o.className="cel";var C=2*Math.PI*30;
 o.innerHTML='<div class="celc"><svg width="96" height="96" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30" fill="none" stroke="var(--bar)" stroke-width="7"/><circle class="celr" cx="36" cy="36" r="30" fill="none" stroke="url(#celg)" stroke-width="7" stroke-linecap="round" transform="rotate(-90 36 36)" stroke-dasharray="'+C.toFixed(1)+'" style="--o:'+(C*(1-lv/100)).toFixed(1)+';--c0:'+C.toFixed(1)+'"/><defs><linearGradient id="celg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9b8cff"/><stop offset="1" stop-color="#5b4bd6"/></linearGradient></defs><text x="36" y="41" text-anchor="middle" font-size="15" font-weight="800" fill="var(--tx)">'+lv+' %</text></svg><b>'+(lv>=100?'Objectif atteint !':'Objectif à '+lv+' %')+'</b><span class="mut">'+esc(p.name)+' : '+eur(num(p.saved))+' sur '+eur(p.target)+'</span></div>';
 o.onclick=function(){o.remove()};document.body.appendChild(o);setTimeout(function(){if(o.parentNode)o.remove()},2800)}
function addP(){var n=document.getElementById("pn").value.trim();if(!n)return need(["pn"],"Donne un nom à ton objectif");var id=uid();S.projects.push({id:id,name:n,target:0,monthly:0,saved:0});FO.np=false;ex=id;save();render();setTimeout(nxProj,150)}
function updP(id,f,v){var B=f==="saved"||f==="target"?mileBefore(id):{};S.projects.forEach(function(p){if(p.id===id)p[f]=num(v)});if(f==="saved")mileAfter(B);else if(f==="target")S.projects.forEach(function(p){if(p.id===id)p.mile=pLv(p)});save();render();if(f==="target")setTimeout(nxProj,150)}
function delP(id){S.projects=S.projects.filter(function(p){return p.id!==id});save();render()}
