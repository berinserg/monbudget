/* MonBudget — Accueil : cartes de l’onglet Accueil, raccourcis */
function hlGo(id){var e=document.getElementById(id);if(!e)return;if(e.scrollIntoView)e.scrollIntoView({behavior:"smooth",block:"center"});e.classList.remove("pulse");void e.offsetWidth;e.classList.add("pulse");setTimeout(function(){e.classList.remove("pulse")},2400)}
function goB(k){rg=null;FO["a"+k]=true;FO["s"+k]=true;tab(1);setTimeout(function(){hlGo("sec-"+k)},500)}
function goDep(){rg=null;qa=false;nfOpen=false;var n=mk(new Date());if(S.cur>n)go(n,1);tab(0);setTimeout(function(){hlGo("quick-c")},500)}
function hgo(f){rg=null;f()}
function frow(t,d,f){return '<button class="mrow" onclick="hgo('+f+')"><span class="n"><b>'+t+'</b><br><span class="mut">'+d+'</span></span>'+CHV+'</button>'}
function helpFns(){return '<div class="card" style="padding-top:6px;padding-bottom:6px">'+
 frow("Solde actuel","L’argent sur ton compte aujourd’hui","function(){tab(0);setTimeout(goSolde,450)}")+
 frow("Revenus et charges fixes","Ton salaire, ton loyer, tes abonnements : ajoutés une fois, comptés chaque mois","function(){goB('income')}")+
 frow("Noter une dépense","Un café, des courses : montant, catégorie, c’est noté","goDep")+
 frow("Conseil du mois et plafonds","Combien dépenser au maximum, et tes propres plafonds par catégorie","function(){tab(1);window.scrollTo(0,0)}")+
 frow("Objectifs d’épargne","Un objectif, une date : combien mettre de côté chaque mois","function(){tab(2)}")+
 frow("Mois à venir","Ce que tu auras sur ton compte, mois par mois","function(){tab(3);window.scrollTo(0,0)}")+
 frow("Cloche et rappels","Les alertes du jour, ouvertes depuis la cloche","function(){tab(0);setTimeout(nfToggle,450)}")+
 '</div>'}
function goTop(){window.scrollTo({top:0,behavior:"smooth"})}
/* Le détail du solde est rangé dans la carte du mois : on ouvre les deux */
function openSolde(){["mois-c","solde-c"].forEach(function(i){var d=document.getElementById(i);if(d&&d.tagName==="DETAILS")d.open=true});FO.mois=FO.solde=true}
/* « Détail » de la carte principale : ouvre la carte du mois, en bas de l'accueil */
function goMois(){var d=document.getElementById("mois-c");if(!d)return;d.open=true;FO.mois=true;d.scrollIntoView({behavior:"smooth",block:"start"});d.classList.remove("pulse");void d.offsetWidth;d.classList.add("pulse");setTimeout(function(){d.classList.remove("pulse")},2400)}
function goSolde(){openSolde();hlGo("solde-c");setTimeout(nxSolde,350)}
function hideStart(){SET().noStart=true;save();render()}
function startCard(){if(SET().noStart||S.cur!==mk(new Date()))return"";
 var ST=[[S.start>0||fromOn(S.cur),"Indique l’argent sur ton compte","goSolde()","Accueil · Solde actuel"],[S.items.some(function(i){return i.type==="income"&&ik(i)!=="remb"&&i.amount>0}),"Ajoute ton salaire","goB(\'income\')","Budget · Revenus"],[S.items.some(function(i){return (i.type==="fixed"||i.type==="sub")&&i.amount>0}),"Ajoute une charge fixe (loyer…)","goB(\'fixed\')","Budget · Charges fixes"],[S.items.some(function(i){return i.type==="var"&&i.amount>0})||S.buys.length>0,"Note ta première dépense","goDep()","Accueil · Ajouter une dépense"]];
 var n=ST.filter(function(x){return x[0]}).length;if(n===ST.length)return"";
 var CK='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
 return '<div class="card"><div class="ckh"><h2 style="margin:0">Pour bien démarrer</h2><span class="pill">'+n+' / '+ST.length+'</span></div><div class="mut" style="margin:4px 0 6px">Quelques gestes pour que tes chiffres soient justes</div>'+(n<3?'<button class="fromb" style="margin:2px 0 8px" onclick="wzOpen()">Me guider en 3 questions</button>':'')+ST.map(function(x){return '<button class="ckr'+(x[0]?' done':'')+'" onclick="'+x[2]+'"><span class="ckc"></span><span class="t">'+x[1]+'<span class="tn">'+x[3]+'</span></span><span class="go">'+ic("right",18)+'</span></button>'}).join("")+'<button class="ckm" onclick="hideStart()">Masquer cette liste</button></div>'}
function home(t){
 var fu=S.cur>mk(new Date()),out=Math.round((t.dep+t.spent)*100)/100,pct=t.inc>0?Math.min(100,Math.round(out/t.inc*100)):0,fx=sum("fixed")+sum("sub"),kp=sum("klarna"),b=bal();
 var AJ=fu?dqAdj(S.cur):null;if(AJ&&AJ.g){t=Object.assign({},t,{left:Math.round((t.left-AJ.own)*100)/100});b=Object.assign({},b,{now:Math.round((b.now-AJ.cum)*100)/100})}
 var bd=balDate(),sl=bd.cu?"Solde actuel":fu?"Solde estimé":"Solde fin de mois";
 var pj=parJour(t),av=conseil(t),tx=fu?(AJ.g?'Une fois tout payé, quotidien déduit':'Avant tes dépenses du quotidien'):pj>0?'<b class="hpv">'+eur(pj)+'</b>par jour jusqu’au '+dim(S.cur):av.m;
 var h='<div class="card hero"><img class="hglow" src="assets/portefeuille.webp" alt=""><img class="hob" src="assets/portefeuille.webp" width="400" height="334" alt=""><div class="mut">'+(fu?'Reste libre prévu':'Reste libre ce mois-ci')+'</div><div class="big '+(t.left>=0?"ok":"bad")+'"'+(fu?'>'+eur0(t.left):' data-cnt="left" data-v="'+t.left+'">'+eur(t.left))+'</div>'+
  '<div class="hln"><button class="hsol" onclick="goSolde()">'+sl+' <b'+(fu?'>'+eur0(b.now):' data-cnt="now" data-v="'+b.now+'">'+eur(b.now))+'</b></button>'+
  (tx?'<div class="hpj'+(!fu&&pj>0?'':' hpht')+'">'+tx+'</div>':'')+'</div>'+
  '<div class="bar'+(t.left<0?' neg':'')+'"><i style="width:'+pct+'%"></i></div><div class="hdt">'+(fromOn(S.cur)||!(t.inc>0)?'':'<span>'+eurR(out)+(fu?' prévus sur ':' dépensés sur ')+eurR(t.inc)+'</span>')+'<button class="ter" onclick="goMois()">Détail ›</button></div>'+av.b+'</div>'+sect("Au quotidien")+quickBody()+startCard()+recentCard()+alertH()+(cardOn("alert")?alertsH(t):"")+sect("En détail");
 var PE=cardOn("proj")?projEnd(b):null,ttl=fu?'Prévu pour '+esc(mfull(S.cur)):'Ce mois-ci',rows=incRows(t)+(AJ&&AJ.own>0?'<div class="row"><span class="n">Dépenses du quotidien, estimation</span><b>− '+eur(AJ.own)+'</b></div>':'')+'<div class="row"><span class="n">Charges fixes</span><b>− '+eur(fx)+'</b></div>'+(kp>0?'<div class="row"><span class="n">Paiements en plusieurs fois</span><b>− '+eur(kp)+'</b></div>':'')+'<div class="row"><span class="n">Dépenses variables</span><b>− '+eur(sum("var"))+'</b></div><div class="row"><span class="n">Épargne prévue</span><b>− '+eur(t.proj)+'</b></div><div class="row"><span class="n">Shopping</span><b>− '+eur(t.spent)+'</b></div>'+(cardOn("proj")?projPart(b,t):"");
 h+=dfold("mois","mois-c",'<b style="font-size:17px">'+ttl+'</b><br><span class="mut" style="font-size:13px">'+(PE?'Solde estimé fin de mois':'Reste libre')+'</span>','<b class="'+((PE?PE.end:t.left)<0?'bad':'')+'">'+eur(PE?PE.end:t.left)+'</b>','<div style="margin-top:6px"></div>'+rows+soldeCard(b)+mouvCard(b),FO.mois===true);
 return h+(cardOn("ech")?upcoming():"")}
function upcoming(){if(S.cur!==mk(new Date()))return"";var td=new Date().getDate(),l=evs(S.items,S.buys,S.cur).filter(function(x){return x.d>td}).slice(0,8);if(!l.length)return"";
 var h='<div class="card"><h2>Prochaines échéances</h2><div class="mut" style="margin-top:4px">Prélèvements, mensualités et entrées prévus d’ici la fin du mois</div>';
 var tl=l.length;if(!FO.ech)l=l.slice(0,2);l.forEach(function(x){h+='<div class="row"><span class="n"><span class="tag '+x.t+'">'+lbl(x.t)+'</span>'+esc(x.n)+' <span class="mut">· le '+x.d+'</span></span><b class="'+(x.a<0?"":"ok")+'">'+(x.a<0?"− ":"+ ")+eur(Math.abs(x.a))+'</b></div>'});return h+(tl>2?'<button class="x" style="margin-top:10px" onclick="FO.ech=!FO.ech;render()">'+(FO.ech?'Réduire':'Voir tout ('+tl+')')+'</button>':'')+'</div>'}
/* Montant par jour jusqu'à la fin du mois, affiché en face du solde. 0 : une phrase le remplace (conseil) */
function parJour(t){var n=new Date();if(S.cur!==mk(n)||!(t.inc>0)||t.left<.005)return 0;var dl=dim(S.cur)-n.getDate()+1;return dl>1?t.left/dl:0}
/* m : phrase sous le solde ; b : ce qui vient sous la carte (bouton, avertissement) */
function conseil(t){var n=new Date();if(S.cur!==mk(n))return{m:"",b:""};var dl=dim(S.cur)-n.getDate()+1,m='',b='';
 if(t.left<-.005)m='Budget dépassé. Évite les dépenses non essentielles jusqu’à la fin du mois.';
 else if(!(t.inc>0)){m='Ajoute ton salaire et tes charges fixes : je te dirai combien tu peux dépenser.';b='<button class="pbtn hajt" onclick="goB(\'income\')">Ajouter mon salaire</button>'}
 else if(t.left<.005)m='Ton budget du mois est à zéro : il n’y a plus de marge pour dépenser.';
 else if(dl===1)m='Dernier jour du mois : c’est ce que tu peux encore dépenser.';
 var bn=bal().now;if(t.left>.005&&bn<t.left-.5&&!fromOn(S.cur))b+=bn<=.005?'<div class="advice neg">Ton compte est à <b>'+eur(bn)+'</b> aujourd’hui : une partie de ton reste libre vient d’entrées pas encore reçues. Attends-les avant de dépenser.</div>':'<div class="advice neg">Ton compte n’a que <b>'+eur(bn)+'</b> aujourd’hui : une partie de ton reste libre vient d’entrées pas encore reçues. En attendant, vise plutôt <b>'+eur(bn/dl)+'</b> par jour.</div>';
 return{m:m,b:b}}
function alertsH(t){var cs={},l=[];S.items.forEach(function(i){if(i.type!=="income"){var c=i.cat||"Autre";cs[c]=(cs[c]||0)+est(i)}});
 Object.keys(cs).forEach(function(c){var cp=advGet(c)||0;if(cp>0){if(cs[c]>cp)l.push({o:1,c:c,s:cs[c],p:cp});else if(cs[c]>=cp*thr())l.push({o:0,c:c,s:cs[c],p:cp})}});
 var sh=advGet("Shopping")||0,sp=spent();if(sh>0){if(sp>sh)l.push({o:1,c:"Shopping",s:sp,p:sh});else if(sp>=sh*thr())l.push({o:0,c:"Shopping",s:sp,p:sh})}
 if(S.cur===mk(new Date())){var nw=new Date(),dm=new Date(nw.getFullYear(),nw.getMonth()+1,0).getDate(),dy=nw.getDate(),cd=t?consData(t):null,rw=cd&&cd.vivre>0?cd.rows:(sh>0?[{c:"Shopping",a:sh}]:[]);
  rw.forEach(function(r){var cp=r.a,cs2=catSpent(r.c),vs=varSpent(r.c),fx=cs2-vs;if(cp>0&&vs>0&&cs2<cp*thr()){var dd=Math.ceil((cp-fx)*dy/vs);if(dy>=3&&dd>=dy&&dd<=dm-3)l.push({o:0,c:r.c+" : à ce rythme, plafond atteint vers le "+dd,s:cs2,p:cp,pace:1})}})}
 var lo=(S.set&&S.set.low)||0;if(lo>0&&S.cur===mk(new Date())){var bn=bal().now;if(bn<lo)l.push({o:1,c:"Solde sous "+eur(lo),s:bn,low:1})}
 if(S.cur===mk(new Date())&&t&&t.left<0)l.push({o:1,c:"Budget du mois dépassé\u00a0: évite les dépenses non essentielles",s:-t.left,stop:1});
 if(!l.length)return"";l.sort(function(a,b){return b.o-a.o});
 var h='<div class="card"><h2>Alertes de budget</h2>';
 l.forEach(function(x){h+='<div class="row"><span class="n"><span class="tag '+(x.o?"bad":"rem")+'">'+(x.stop?"Stop":x.pace?"Rythme":x.low?"Bas":x.o?"Dépassé":"Proche")+'</span>'+esc(x.c)+'</span><span class="mut">'+(x.stop?'− '+eur(x.s):x.low?eur(x.s):eur(x.s)+' / '+eur(x.p))+'</span></div>'});return h+'</div>'}
