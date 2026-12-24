/* MonBudget — Notifications, même app fermée. Cet appareil s'inscrit, le script Google envoie à l'heure (outils/rappels).
   En ligne (rappels/{uid}) : adresse des appareils, heure du soir, jours de revenu, dernier jour noté. Jamais un montant ni un nom. */
var NTK="budget-notifs",NT={},remSt="",NTP=0,NTT=null;
/* NT, propre à ce téléphone : id de l'appareil, on, vu (fenêtre déjà montrée), s (dernier état envoyé), at (dernier renouvellement) */
try{NT=JSON.parse(localStorage.getItem(NTK)||"{}")||{}}catch(e){}
function ntS(){try{localStorage.setItem(NTK,JSON.stringify(NT))}catch(e){}}
function ntNom(){var u=navigator.userAgent;return /iPhone/.test(u)?"iPhone":/iPad/.test(u)||(/Mac/.test(u)&&navigator.maxTouchPoints>1)?"iPad":/Mac/.test(u)?"Mac":/Android/.test(u)?"téléphone":"appareil"}
function ntCet(){var n=ntNom();return(n==="appareil"?"cet ":n==="iPhone"||n==="iPad"?"cet ":"ce ")+n}
function ntInst(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}
function ntCpt(){return !!(CM&&!CM.out)}
function ntOn(){return !!(NT.on&&ntCpt()&&window.Notification&&Notification.permission==="granted")}
/* Fenêtre au premier lancement de cette version, une seule fois par appareil */
function ntVoir(){return !NT.vu&&!window.claude}
function ntVu(){NT.vu=1;ntS();SET().rem=SET().rem||2}
function ntLoc(ms,tz){return new Date(ms).toLocaleString("sv",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).replace(", "," ")}
function ntEtat(){var x={soir:nfSet("nfSoir",true)?nfTime():"",sal:[],tz:"Europe/Paris"},f="";
 try{x.tz=Intl.DateTimeFormat().resolvedOptions().timeZone||x.tz}catch(e){}
 if(nfSet("nfSal",true))(realItems()||[]).forEach(function(i){var j=+i.day;if(i.type==="income"&&ik(i)==="reg"&&(i.freq||"m")==="m"&&j>=1&&j<=31&&x.sal.indexOf(j)<0)x.sal.push(j)});
 x.sal.sort(function(a,b){return a-b});if(ntTous())x.fait="";else if(streak().today)x.fait=nfDay();return x}
/* « Chaque soir » : le rappel part même si la journée est notée. Son texte change alors sur le téléphone (sw.js), rien de plus en ligne */
function ntTous(){return nfSet("nfTous",false)}
function tgTous(){SET().nfTous=!ntTous();save();render()}
function ntNote(d){try{caches.open("budget-notifs").then(function(c){return c.put("jour-note",new Response(d))}).catch(function(){})}catch(e){}}
/* Appelé à chaque enregistrement : n'envoie que si un rappel change */
function ntMaj(){if(!ntOn()||seeding)return;var td=streak().today;ntNote(td?nfDay():"");if(td)ntRange();var s=JSON.stringify(ntEtat());if(s===NT.s)return;clearTimeout(NTT);NTT=setTimeout(ntVite,800)}
function ntVite(){if(!NTT)return;clearTimeout(NTT);NTT=null;ntPousse().catch(function(){})}
/* Journée notée : le rappel encore affiché sur le téléphone n'a plus lieu d'être */
function ntRange(){try{navigator.serviceWorker.ready.then(function(r){return r.getNotifications({tag:"mb-soir"})}).then(function(l){l.forEach(function(n){n.close()})}).catch(function(){})}catch(e){}}
/* App fermée juste après une dépense : on envoie tout de suite */
document.addEventListener("visibilitychange",function(){if(document.hidden)ntVite();else ntMaj()});
async function ntPousse(plus){var x=ntEtat(),s=JSON.stringify(x);x.p=ntSuite(x,Date.now(),ntLoc);Object.assign(x,plus||{});x.ts=Date.now();await fbReady();var u=BFB.user();if(!u||!CM||u.uid!==CM.uid)throw{code:"auth/no-user"};await BFB.rap(CM.uid,x);NT.s=s;ntS()}
function ntDev(k){var d={};d[NT.id]={k:k,n:ntNom(),ts:Date.now()};return{dev:d}}
async function ntActive(){if(window.claude){toast("Possible dans la vraie app");return}
 if(!ntCpt()){NTP=1;remAsk=false;ACM=CM?CM.mail:"";accOpen(CM?"in":"new");return}
 if(/^iP/.test(ntNom())&&!ntInst()){remSt="inst";remAsk=true;render();return}
 if(!("Notification"in window)||!("serviceWorker"in navigator)||!("PushManager"in window)){toast("Pas possible sur "+ntCet());return}
 var p=await Notification.requestPermission();if(p!=="granted"){remSt="non";remAsk=true;render();return}
 ntB(true);
 try{await fbReady();var k=await BFB.token(await navigator.serviceWorker.ready);if(!NT.id)NT.id="a"+uid()+uid();await ntPousse(ntDev(k));NT.on=1;NT.at=Date.now();ntVu();save();
  if(SET().rem===1){remSt="cal";remAsk=true}else{remAsk=false;wzMaybe()}render();toast("Notifications activées")}
 catch(e){ntB(false);var f=document.querySelector(".ntf");if(f)f.textContent="Code : "+String(e&&(e.code||e.name)||"inconnu");toast("Activation impossible, réessaie")}}
function ntB(b){var e=document.getElementById("nt-b");if(e){e.disabled=b;e.textContent=b?"Activation…":"Activer"}}
async function ntOff(){if(!NT.on)return;NT.on=0;NT.s="";ntS();try{await ntPousse(ntDev(""))}catch(e){}try{await BFB.noToken()}catch(e){}}
function ntBasc(){if(ntOn()){ntOff();render();toast("Notifications coupées")}else ntActive()}
async function ntEssai(){try{await ntPousse({p:Date.now(),essai:Date.now()});toast("Arrive d’ici 5 minutes")}catch(e){toast("Essai impossible, réessaie")}}
/* L'adresse d'un appareil peut changer : renouvelée une fois par semaine */
async function ntVeille(){if(!ntOn())return;try{if(Date.now()-(NT.at||0)>7*864e5){await fbReady();var k=await BFB.token(await navigator.serviceWorker.ready);await ntPousse(ntDev(k));NT.at=Date.now();ntS()}else ntMaj()}catch(e){}}
function ntOuvre(g){if(g==="soir"&&tour<0&&!ACV)goDep()}
try{navigator.serviceWorker.addEventListener("message",function(e){if(e.data&&e.data.g)ntOuvre(e.data.g)})}catch(e){}

/* Fenêtre */
function remLater(){ntVu();remAsk=false;remSt="";wzMaybe();save();render()}
function remFin(){SET().rem=2;remAsk=false;remSt="";save();render()}
function remCal(){remSt="cal";remAsk=true;render()}
var BELL='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 003.4 0"/></svg>';
function remN(){return '<div class="ntx" aria-hidden="true"><img src="assets/monbudget.png" alt="" width="40" height="40"><div><b>Tes dépenses du jour ?</b><span>Note-les en une minute.</span></div><time>'+nfTime()+'</time></div>'}
function remE(L){return '<ol class="nte">'+L.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ol>'}
function remB(a,b){return '<div class="add">'+(a?'<button style="flex:1;background:var(--fill);color:var(--tx)" onclick="'+a[1]+'">'+a[0]+'</button>':'')+'<button id="nt-b" style="flex:1.4" onclick="'+b[1]+'">'+b[0]+'</button></div>'}
function remH(){if(!remAsk||tour>=0)return"";var h,old=SET().rem===1;
 if(remSt==="cal")h='<div class="remi">'+BELL+'</div><h2>Supprime l’ancien rappel</h2><p class="mut tp">Si tu avais ajouté MonBudget à Calendrier, enlève-le pour ne pas être prévenu deux fois.</p>'+remE(["Dans <b>Calendrier</b>, touche « MonBudget : note tes dépenses », à la date d’aujourd’hui.","Touche <b>Supprimer l’événement</b>.","Choisis <b>Supprimer tous les événements futurs</b>."])+remB(null,["C’est fait","remFin()"]);
 else if(remSt==="inst")h='<div class="remi">'+BELL+'</div><h2>Ajoute d’abord l’app</h2><p class="mut tp">Sur '+ntNom()+', les notifications marchent depuis l’icône de l’écran d’accueil.</p>'+remE(["Dans Safari, touche <b>Partager</b>, puis <b>Sur l’écran d’accueil</b>.","Ouvre MonBudget depuis son icône et connecte-toi : ton budget te suit.","Active les notifications."])+remB(null,["J’ai compris","remLater()"]);
 else if(remSt==="non")h='<div class="remi">'+BELL+'</div><h2>Notifications bloquées</h2><p class="mut tp">Autorise MonBudget dans les réglages de '+ntCet()+', partie Notifications, puis reviens les activer dans Réglages, Rappels.</p>'+remB(null,["J’ai compris","remLater()"]);
 else h=(old?'<span class="ntn">Nouveau</span>':'')+remN()+'<h2>MonBudget te prévient, même fermé</h2><p class="mut tp">Le soir si tu n’as rien noté, et le jour de tes revenus. Aucun montant ne s’affiche.</p>'+(old?'<p class="mut tp">Il remplace le rappel de Calendrier. On te montre comment l’enlever juste après.</p>':'')+(ntCpt()?'':'<p class="mut tp">Il te faut un compte Berinserg, gratuit.</p>')+remB(["Pas maintenant","remLater()"],[ntCpt()?"Activer":CM?"Me connecter":"Créer mon compte","ntActive()"])+'<p class="mut ntf">À retrouver dans Réglages, Rappels.</p>';
 return '<div class="sheet mid"><div class="card tour remc ntw" role="dialog" aria-modal="true">'+h+'</div></div>'}
