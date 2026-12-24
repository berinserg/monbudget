/* MonBudget — Cloche : centre de notifications */
/* Cloche de notifications : rappel du soir + jour de salaire */
/* Pastille de profil : initiale + couleur au choix */
var nfOpen=false,BELLF='<svg class="ic" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17h12l-1.6-2.2v-4a4.4 4.4 0 0 0-8.8 0v4L6 17z"/><path d="M10 20a2 2 0 0 0 4 0" fill="none"/></svg>',BELLI='<svg class="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17h12l-1.6-2.2v-4a4.4 4.4 0 0 0-8.8 0v4L6 17z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>';
function nfSet(k,d){var v=SET()[k];return v===undefined?d:v}
function nfTime(){var t=SET().nfTime;return /^\d\d:\d\d$/.test(t||"")?t:"20:00"}
function nfDay(){var n=new Date();return mk(n)+"-"+("0"+n.getDate()).slice(-2)}
function realItems(){var nk=mk(new Date());if(S.cur===nk)return S.items;var m=S.m&&S.m[nk];return m&&m.items||null}
function nfList(){var L=[],n=new Date(),R=SET().read||{},ms=n.getHours()*60+n.getMinutes();
 if(nfSet("nfSal",true)&&realItems()){realItems().forEach(function(i){if(i.type==="income"&&ik(i)==="reg"&&(i.freq||"m")==="m"&&i.day>0&&n.getDate()>=i.day){var k="sal:"+i.id+":"+mk(n);L.push({k:k,t:"sal",id:i.id,r:R[k]===1,d:R[k]===2,title:n.getDate()===i.day?"Revenu attendu aujourd’hui : "+i.name:i.name+" attendu le "+i.day,text:"Vérifie que le montant de ce mois est exact. Il peut changer (heures, primes, retenues…).",amount:i.amount})}})}
 if(nfSet("nfSoir",true)&&!streak().today){var t=nfTime().split(":");if(ms>=+t[0]*60+ +t[1]){var k2="soir:"+nfDay();L.push({k:k2,t:"soir",r:R[k2]===1,d:R[k2]===2,title:"Rappel quotidien des dépenses",text:"Prends une minute pour noter ce que tu as dépensé aujourd’hui."})}}
 {var pk0=pkey(mk(n)),k5="bil:"+pk0;if(bilData(pk0))L.push({k:k5,t:"bil",r:R[k5]===1,d:R[k5]===2,title:"Ton bilan de "+mfull(pk0).split(" ")[0]+" est prêt",text:"Reste final, dépenses, objectifs : ton mois écoulé en un coup d’œil."})}
 if(CM&&CM.out){var k6="acc:"+CM.uid;L.push({k:k6,t:"acc",r:R[k6]===1,d:R[k6]===2,title:"Reconnecte-toi à ton compte",text:"La sauvegarde en ligne est en pause. Ton budget reste sur ce téléphone."})}
 var bd=bkDays();if(bd>=30&&!(CM&&!CM.out)){var k4="bk:"+Math.floor(bd/30);L.push({k:k4,t:"bk",r:R[k4]===1,d:R[k4]===2,title:"Pense à copier ta sauvegarde",text:(SET().bkAt?"Ta dernière copie date de plus de 30 jours.":"Tu n’as encore jamais copié ta sauvegarde.")+" Garde-la dans Notes : si les données de Safari sont effacées, tes chiffres ne sont pas perdus."})}
 if(vlt(SET().seenV,MB_NEWS[0].v)||vlt(MB_V,SET().seenV)){var nw=MB_NEWS[0],k3="news:"+nw.v;L.push({k:k3,t:"news",r:R[k3]===1,d:R[k3]===2,title:"Nouveau dans MonBudget "+nw.v,text:nw.s||(nw.t+" : "+nw.items.length+(nw.items.length>1?" changements.":" changement."))})}
 return L.filter(function(x){return !x.d}).sort(function(a,b){return (a.r?1:0)-(b.r?1:0)})}
function nfUnread(){return nfList().filter(function(x){return !x.r}).length}
function nfRead(k,v){var s=SET();s.read=s.read||{};s.read[k]=v||1;var ks=Object.keys(s.read);while(ks.length>80){delete s.read[ks.shift()]}}
function nfToggle(){nfOpen=!nfOpen;render()}
function nfClose(){nfOpen=false;render()}
function nfDel(k){if(k.indexOf("news:")===0)SET().seenV=MB_NEWS[0].v;nfRead(k,2);save();render()}
function nfAll(){nfList().forEach(function(x){nfRead(x.k,2)});save();render();bellUpd()}
function nfOne(k){nfRead(k);save();render()}
function nfSal(id,k){var e=document.getElementById("nf-"+id),v=e?e.value:"";if(v!=="")(realItems()||[]).forEach(function(i){if(i.id===id)i.amount=num(v)});nfRead(k);save();render();toast("Montant confirmé")}
function nfAdd(k){if(S.cur>mk(new Date()))go(mk(new Date()),1);nfRead(k);save();goDep()}
function tgNf(k){SET()[k]=!nfSet(k,true);save();render()}
function setNfTime(v){if(/^\d\d:\d\d$/.test(v||""))SET().nfTime=v;save();render();toast("Heure enregistrée")}
function bellUpd(){var el=document.getElementById("bell");if(!el||!el.getAttribute)return;var n=nfUnread();var ol=el.getAttribute("data-n");if(ol===String(n))return;el.setAttribute("data-n",String(n));el.className="bell"+(n?" on":"")+(n>+(ol||0)?" rg":"");el.innerHTML=(n?BELLF:BELLI)+(n?'<i class="bd">'+n+'</i>':"");el.setAttribute("aria-label",n?n+" notification"+(n>1?"s":""):"Notifications")}
var BKI='<svg class="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
function nfH(){if(!nfOpen||tour>=0)return"";var L=nfList(),un=L.filter(function(x){return !x.r}).length,b;
 if(!L.length)b='<p class="mut tp" style="text-align:center">Rien pour l’instant. Le rappel quotidien, tes jours de revenus et les nouveautés de MonBudget apparaissent ici.</p>';
 else b=L.map(function(x){var a;
  if(x.t==="news")a='<div class="nfa"><button onclick="newsGo(\''+x.k+'\')">Découvrir</button></div>';
  else if(x.t==="bil")a='<div class="nfa"><button onclick="bilGo(\''+x.k+'\')">Voir mon bilan</button></div>';
  else if(x.t==="acc")a='<div class="nfa"><button onclick="ACM=CM?CM.mail:\'\';accOpen(\'in\')">Me reconnecter</button></div>';
  else if(x.t==="bk")a='<div class="nfa"><button onclick="bkGo(\''+x.k+'\')">Sauvegarder</button></div>';
  else if(x.t==="sal")a=x.r?'<div class="mut" style="margin-top:6px">Montant confirmé.</div>':'<div class="nfa"><input id="nf-'+x.id+'" type="number" step="0.01" inputmode="decimal" value="'+x.amount+'"><button onclick="nfSal(\''+x.id+'\',\''+x.k+'\')">Confirmer</button></div>';
  else a=x.r?'':'<div class="nfa"><button onclick="nfAdd(\''+x.k+'\')">Ajouter une dépense</button></div>';
  var del='<button class="nfl nfd" onclick="nfDel(\''+x.k+'\')">Effacer</button>',c={news:"#7b6cf6",bk:"#3d86ff"}[x.t]||"#1fb5a3";
  a=a.replace("<button ",'<button class="nfp" ');a=a.indexOf('class="nfa"')>0?a.slice(0,-6)+del+'</div>':a+'<div class="nfa">'+del+'</div>';
  return '<div class="nfi'+(x.r?' rd':'')+'" data-k="'+x.k+'" style="--c:'+c+'"><span class="nfg">'+(x.t==="sal"?ic("wallet",18):x.t==="news"?STARI:x.t==="bk"?BKI:x.t==="bil"?ic("chart",18):BELLI)+'</span><div class="nfb"><b>'+esc(x.title)+'</b><div class="mut">'+x.text+'</div>'+a+'</div></div>'}).join("");
 return '<div class="sheet mid" onclick="if(event.target===this)nfClose()"><div class="card tour remc nfc"><div class="nfh"><h2 style="margin:0">Notifications</h2><button class="nfx" onclick="nfClose()" aria-label="Fermer">'+ic("x",18)+'</button></div>'+b+'<button class="fromb" onclick="nfClose();tab(4);rgo(\'notif\')">'+ic("sliders",16)+'Régler les rappels</button></div></div>'}
try{setInterval(bellUpd,30000);document.addEventListener("visibilitychange",function(){if(!document.hidden)bellUpd()})}catch(e){}
