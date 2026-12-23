/* MonBudget — Assistant de démarrage (3 questions) */
/* Assistant de démarrage : 3 questions (solde, salaire, loyer) */
var wz=-1;
function wzMaybe(){if(!S.items.some(function(x){return x.amount>0})&&!(S.start>0)&&!SET().wzSeen){SET().wzSeen=1;wz=0}}
function wzOpen(){wz=0;render();wzFocus()}
function wzFocus(){setTimeout(function(){var e=document.getElementById("wz-a");if(e&&e.focus)try{e.focus({preventScroll:true})}catch(x){e.focus()}},200)}
function wzClose(){wz=-1;render()}
function wzNext(skip){
 var a=num((document.getElementById("wz-a")||{}).value),d=Math.max(1,Math.min(31,Math.round(num((document.getElementById("wz-d")||{}).value))||1));
 if(!skip&&a>0){
  if(wz===0){S.start=a;S.from={k:S.cur,d:new Date().getDate()}}
  else if(wz===1){var z=S.items.filter(function(x){return x.type==="income"&&x.name==="Salaire"&&!(x.amount>0)})[0];if(z){z.amount=a;z.freq="m";z.kind="reg";z.day=d;z.cat="Salaire"}else S.items.push({id:uid(),type:"income",name:"Salaire",amount:a,cat:"Salaire",freq:"m",kind:"reg",day:d})}
  else if(wz===2)S.items.push({id:uid(),type:"fixed",name:"Loyer",amount:a,cat:"Logement",freq:"m",day:d});
  save()}
 wz++;render();wzFocus()}
function wzDep(){wz=-1;goDep()}
function wzH(){if(wz<0||tour>=0||nameAsk||remAsk)return"";
 var Q=[["Combien as-tu sur ton compte aujourd’hui ?","Pour que ton solde soit juste dès le départ.","Argent sur ton compte (€)",0],["Quel est ton salaire par mois ?","Le montant que tu reçois chaque mois.","Salaire mensuel (€)","Jour de versement"],["Combien payes-tu de loyer ?","Prélevé chaque mois. Passe si tu n’en as pas.","Loyer mensuel (€)","Jour de prélèvement"]],h;
 if(wz>=3){var t=totals(),any=S.items.some(function(x){return x.amount>0})||S.start>0;
  h='<h2>C’est prêt</h2><p class="mut tp" style="text-align:center">'+(any?'Voici ce que je calcule pour ce mois-ci.':'Tu pourras tout compléter dans Budget, à ton rythme.')+'</p>'+(any?'<div style="text-align:center;margin:6px 0 4px"><div class="mut">Reste libre ce mois-ci</div><div class="big '+(t.left>=0?"ok":"bad")+'" style="font-size:36px">'+eur(t.left)+'</div></div>'+conseil(t):'')+'<div class="add" style="margin-top:12px"><button style="flex:1;background:var(--fill);color:var(--tx)" onclick="wzClose()">Terminer</button><button style="flex:2" onclick="wzDep()">Ajouter une dépense</button></div>'}
 else{var q=Q[wz];
  h='<div class="stp">Question '+(wz+1)+' sur 3</div><h2>'+q[0]+'</h2><p class="mut tp" style="text-align:center">'+q[1]+'</p><input id="wz-a" type="number" step="0.01" inputmode="decimal" enterkeyhint="next" placeholder="'+q[2]+'" aria-label="'+q[2]+'" style="width:100%;box-sizing:border-box;text-align:center;font-size:22px;margin:4px 0 8px" onkeydown="if(event.key===\'Enter\'){event.preventDefault();wzNext()}">'+(q[3]?'<div class="row"><span class="n">'+q[3]+'</span><input id="wz-d" type="number" inputmode="numeric" min="1" max="31" value="1" style="width:84px;text-align:center" aria-label="'+q[3]+'"></div>':'')+'<div class="add" style="margin-top:12px"><button style="flex:1;background:var(--fill);color:var(--tx)" onclick="wzNext(true)">Passer</button><button style="flex:2" onclick="wzNext()">Continuer</button></div><div class="mut" style="text-align:center;font-size:13px;margin-top:10px"><a href="#" onclick="wzClose();return false" style="color:var(--mut)">Je le ferai plus tard</a></div>'}
 return '<div class="sheet mid"><div class="card tour remc">'+h+'</div></div>'}
