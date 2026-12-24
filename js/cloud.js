/* MonBudget — Cloud : sauvegarde en ligne (compte Berinserg, Firebase) et synchronisation dans Claude */
var CREF=null,pend=null,CS="local";
/* Configuration publique du projet Firebase (pas un secret : les règles outils/firestore.rules protègent les données) */
var FBC={apiKey:"AIzaSyBW2LYDOegnoJIB4UXPGN45P0_keVZg1rk",authDomain:"berinserg.firebaseapp.com",projectId:"berinserg",messagingSenderId:"897793678944",appId:"1:897793678944:web:b6b5d9a8a3d74d0761ed05"};
/* CM : lien entre ce téléphone et le compte. uid, mail, rev (version en ligne connue), h (empreinte du dernier état envoyé), dirty (changements à envoyer), at (dernière synchro), ver (e-mail confirmé), out (à reconnecter) */
var CMK="budget-cloud",BKK="budget-v1-avant-cloud",CM=null;
try{var _c=JSON.parse(localStorage.getItem(CMK)||"null");if(_c&&_c.uid)CM=_c}catch(e){}
/* Comptes du premier projet Firebase (fce22, 23 déc. 2026) : on oublie le lien, le budget du téléphone ne bouge pas, et l'invitation revient avec l'e-mail déjà rempli */
var CMO="";if(CM&&CM.p!==FBC.projectId){CMO=CM.mail||"";CM=null;try{localStorage.removeItem(CMK);localStorage.removeItem("budget-compte-plus-tard")}catch(e){}}
function cmS(){try{if(CM)localStorage.setItem(CMK,JSON.stringify(CM));else localStorage.removeItem(CMK)}catch(e){}}
function cmWhen(t){var d=new Date(t),n=new Date(),h=d.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});return(d.toDateString()===n.toDateString()?"aujourd’hui":"le "+d.toLocaleDateString("fr-FR",{day:"numeric",month:"long"}))+" à "+h}
function csText(){
 if(!CREF&&CM){if(CM.out)return "Reconnecte-toi pour reprendre la sauvegarde en ligne.";if(CS==="load")return "Sauvegarde en cours…";if(ACF)return "En attente de ton choix entre deux versions.";if(CS==="big")return "Ton budget est trop volumineux pour la sauvegarde en ligne. Il reste enregistré sur ce téléphone.";if(CS==="err"||CM.dirty)return "En attente de connexion. Tes changements sont sur ce téléphone et partiront dès que possible.";return "Sauvegardé en ligne"+(CM.at?" "+cmWhen(CM.at):"")+"."}
 return CS==="ok"?"Synchronisé avec ton cloud.":CS==="load"?"Synchronisation en cours…":CS==="err"?"Cloud indisponible pour le moment. Tes données restent sur cet appareil et seront envoyées dès que possible.":"Pas de compte. Tes données sont seulement sur cet appareil."}
function cst(s){var p=CS;CS=s;var e=document.getElementById("cst");if(e)e.textContent=csText();csUpd();if(cur===4&&rg==="c"&&p!==s&&!ACV&&!document.querySelector(".sheet"))render();if(CREF&&s==="ok"&&p!=="ok")toast("Cloud connecté")}
function cloudPush(){
 ntMaj();
 if(CREF){clearTimeout(pend);pend=setTimeout(function(){CREF.set({d:JSON.stringify(S),ts:S.ts||Date.now()}).then(function(){cst("ok")}).catch(function(){cst("err")})},800);return}
 if(!CM||seeding||cHash(S)===CM.h)return;CM.dirty=1;cmS();cloudSoon(1500)}
function cloudSoon(ms){clearTimeout(pend);pend=setTimeout(cloudSync,ms)}
/* Empreinte du contenu utile : ignore ce qui change sans que la personne modifie son budget (mois affiché, notifs lues, prévisions automatiques) */
function cHash(o){var m={};Object.keys(o.m||{}).sort().forEach(function(k){var x=o.m[k];if(x.proj&&x.sig===sigOf(x)&&x.start===x.gs)return;m[k]=x});
 var s=JSON.stringify([m,Object.keys(o).sort().filter(function(k){return["ts","m","cur","items","shop","buys","start","caps","set","noTour"].indexOf(k)<0}).map(function(k){return[k,o[k]]}),Object.keys(o.set||{}).sort().filter(function(k){return["read","seenV","since","bkAt","rem","wzSeen"].indexOf(k)<0}).map(function(k){return[k,o.set[k]]})]);
 var a=5381,b=52711;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);a=(a*33)^c;b=(b*33)^c;a|=0;b|=0}return a+"."+b+"."+s.length}
/* Ce que contient un budget : sert à l'invitation et au choix entre deux versions */
function cSum(o){var ms=Object.keys(o.m||{}).filter(function(k){return !o.m[k].proj}),it=(o.m&&o.m[o.cur]&&o.m[o.cur].items)||o.items||[],b=0;ms.forEach(function(k){b+=(o.m[k].buys||[]).length});if(!ms.length)b=(o.buys||[]).length;
 return{ch:it.filter(function(i){return(i.type==="fixed"||i.type==="sub"||i.type==="klarna")&&i.amount>0}).length,dep:b,obj:(o.projects||[]).length,any:b>0||(o.projects||[]).length>0||it.some(function(i){return i.amount>0})||o.start>0}}
/* Firebase n'est chargé que si la personne a un compte ou en ouvre un */
var FBP=null;
function fbReady(){if(!FBP){FBP=new Promise(function(ok,ko){if(window.BFB)return ok();var s=document.createElement("script");s.src="js/firebase.js";s.onload=ok;s.onerror=function(){s.remove();ko({code:"auth/network-request-failed"})};document.head.appendChild(s)}).then(function(){return BFB.start(FBC)});FBP.catch(function(){FBP=null})}return FBP}
var SYN=null,ACF=null;
function cloudSync(){if(!CM||CREF||window.claude||ACF)return Promise.resolve(false);if(SYN)return SYN;clearTimeout(pend);cst("load");SYN=cSync().then(function(r){SYN=null;cst(CS==="load"?(r?"ok":"err"):CS);if(CM&&CM.dirty&&r)cloudSoon(1500);return r},function(e){SYN=null;cErr(e);return false});return SYN}
function cErr(e){var c=String(e&&e.code||"");if(CM&&/user-token-expired|user-not-found|user-disabled|invalid-user-token/.test(c)){CM.out=1;cmS();bellUpd()}cst("err")}
async function cSync(){
 await fbReady();var u=BFB.user();if(!CM)return false;
 if(!u||u.uid!==CM.uid){CM.out=1;cmS();bellUpd();return false}
 if(CM.out){delete CM.out;cmS()}
 if(u.emailVerified&&!CM.ver){CM.ver=1;cmS()}
 for(var i=0;i<3;i++){
  var r=await BFB.get(CM.uid,"monbudget");if(!CM)return false;
  if(r&&(BAD||r.rev!==CM.rev)){
   var c=null;try{c=JSON.parse(r.d)}catch(e){}if(!c||!Array.isArray(c.items))return false;
   if(!BAD&&cHash(c)===cHash(S)){CM.rev=r.rev;CM.h=cHash(S);CM.dirty=0}
   else if(BAD||!CM.dirty||!cSum(S).any){if(uiBusy()){cloudSoon(5000);return true}cAdopt(c,r.rev)}
   else{ACF={c:c,rev:r.rev};accOpen("conf");return false}
   CM.at=Date.now();cmS();return true}
  /* Copie disparue : le compte a peut-être été supprimé sur un autre téléphone, on vérifie avant de réécrire */
  if(!r&&CM.rev>0){await BFB.reload();if(!CM)return false}
  if(!r)CM.rev=0;
  if(BAD)return false;
  if(r&&!CM.dirty){CM.at=Date.now();cmS();return true}
  var h=cHash(S),d=JSON.stringify(S);if(d.length>=900000||new Blob([d]).size>1000000){cst("big");return false}
  var n=await BFB.put(CM.uid,"monbudget",CM.rev,d,S.ts||Date.now());if(!CM)return false;
  if(n>0){CM.rev=n;CM.h=h;CM.dirty=cHash(S)===h?0:1;CM.at=Date.now();cmS();return true}}
 return false}
/* Remplace le budget de ce téléphone par celui reçu */
function cAdopt(c,rev){BAD=null;S=c;S.buys=S.buys||[];S.noTour=true;SET().rem=SET().rem||2;if(SET().name===undefined)SET().name="";tour=-1;nameAsk=remAsk=false;wz=-1;var sd=seeding;seeding=true;go(mk(new Date()));seeding=sd;if(CM){CM.rev=rev;CM.h=cHash(S);CM.dirty=0;cmS()}}
function cKeep(o){try{localStorage.setItem(BKK,JSON.stringify(o));return true}catch(e){return false}}
/* Ne remplace rien pendant que la personne écrit ou regarde une fenêtre (sauf la fenêtre du compte, qui l'a demandé) */
function uiBusy(){if(ACV&&ACV!=="inv")return false;var a=document.activeElement;return !!(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))||!!document.querySelector(".sheet:not(.fx-out)")}
document.addEventListener("visibilitychange",function(){if(!CM||window.MB_GATE)return;if(document.hidden){if(CM.dirty)cloudSync()}else if(CM.dirty||Date.now()-(CM.at||0)>30000)cloudSync()});
window.addEventListener("online",function(){if(CM)cloudSync()});
