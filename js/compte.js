/* MonBudget — Compte Berinserg : invitation, création, connexion, choix entre deux versions, suppression */
/* ACV : fenêtre affichée. inv, new, in, reset, sent, ok, conf, del */
var ACV=null,ACM="",ACB=false,LATK="budget-compte-plus-tard",ATK="budget-compte-essais";
function accOpen(v){ACV=v;nfOpen=false;render();if(v==="new"||v==="in"||v==="reset")fbReady().catch(function(){})}
function accGo(v){var e=document.getElementById("ac-m");if(e)ACM=e.value.trim();accOpen(v)}
function accClose(){ACV=null;render()}
/* Invitation à l'ouverture ; « Plus tard » la repousse de 7 jours */
function invMaybe(){if(CM||window.claude||BAD||tour>=0||nameAsk||remAsk||wz>=0||ACV)return;var l=0;try{l=+localStorage.getItem(LATK)||0}catch(e){}if(Date.now()-l<7*864e5)return;ACV="inv";render()}
function accLater(){try{localStorage.setItem(LATK,String(Date.now()))}catch(e){}accClose()}
/* Essais limités : 5 erreurs puis une attente qui double à chaque fois (Firebase bloque aussi de son côté) */
function atGet(){try{return JSON.parse(localStorage.getItem(ATK))||{n:0,u:0}}catch(e){return{n:0,u:0}}}
function atFail(){var a=atGet();a.n++;if(a.n>=5)a.u=Date.now()+Math.min(900,30*Math.pow(2,a.n-5))*1000;try{localStorage.setItem(ATK,JSON.stringify(a))}catch(e){}}
function atOk(){try{localStorage.removeItem(ATK)}catch(e){}}
function accErr(e){var c=String(e&&e.code||"");
 if(/invalid-credential|wrong-password|user-not-found/.test(c))return ACV==="del"?"Mot de passe incorrect.":"E-mail ou mot de passe incorrect.";
 if(/email-already-in-use/.test(c))return "Un compte existe déjà avec cet e-mail. Connecte-toi plutôt.";
 if(/invalid-email|missing-email/.test(c))return "Vérifie ton adresse e-mail.";
 if(/weak-password|password-does-not-meet|missing-password/.test(c))return "Choisis un mot de passe d’au moins 8 caractères.";
 if(/too-many-requests/.test(c))return "Trop d’essais. Attends quelques minutes avant de recommencer.";
 if(/user-disabled/.test(c))return "Ce compte est désactivé. Écris à berinserg.app@gmail.com.";
 if(/network|unavailable|timeout/.test(c)||navigator.onLine===false)return "Pas de connexion. Réessaie quand tu as du réseau.";
 return "Ça n’a pas marché. Réessaie dans un instant."}
function accMsg(t){var e=document.getElementById("ac-e");if(e){e.textContent=t||"";e.hidden=!t}}
function accBusy(b,t){ACB=b;var e=document.getElementById("ac-b");if(e){e.disabled=b;if(b){e.setAttribute("data-t",e.textContent);e.textContent=t}else if(e.getAttribute("data-t"))e.textContent=e.getAttribute("data-t")}}
async function accSend(ev){ev.preventDefault();if(ACB)return false;var v=ACV,m=(document.getElementById("ac-m")||{}).value,p=(document.getElementById("ac-p")||{}).value||"";m=(m||"").trim();ACM=m;accMsg("");
 if(!/^\S+@\S+\.\S+$/.test(m)){accMsg("Vérifie ton adresse e-mail.");return false}
 if(v==="new"&&p.length<8){accMsg("Choisis un mot de passe d’au moins 8 caractères.");return false}
 if(v==="in"&&!p){accMsg("Entre ton mot de passe.");return false}
 var a=atGet();if(v==="in"&&a.u>Date.now()){accMsg("Trop d’essais. Réessaie dans "+Math.ceil((a.u-Date.now())/1000)+" secondes.");return false}
 accBusy(true,v==="new"?"Création…":v==="in"?"Connexion…":"Envoi…");
 try{await fbReady();
  if(v==="reset"){await BFB.reset(m);accBusy(false);if(ACV)accOpen("sent");return false}
  var u=v==="new"?await BFB.create(m,p):await BFB.login(m,p);atOk();
  if(CM&&CM.uid===u.uid)delete CM.out;else CM={uid:u.uid,mail:u.email,rev:v==="new"?0:-1,h:"",dirty:1};if(u.emailVerified)CM.ver=1;ACF=null;cmS();
  if(v==="new")BFB.verify().catch(function(){});
  var ok=await cloudSync();accBusy(false);
  if(ACF)return false;
  if(v==="new"){accOpen("ok");return false}
  if(tour>=0||nameAsk||remAsk||wz>=0){if(ok){tour=-1;nameAsk=remAsk=false;wz=-1;S.noTour=true;SET().rem=SET().rem||1;save()}}
  accClose();toast(ok?"Ton budget est à jour":"Connecté, copie en attente")}
 catch(e){accBusy(false);if(v==="in"&&/invalid-credential|wrong-password|user-not-found/.test(String(e&&e.code)))atFail();accMsg(accErr(e))}
 return false}
function accEye(b){var e=document.getElementById("ac-p");if(!e)return;var s=e.type==="password";e.type=s?"text":"password";b.textContent=s?"Masquer":"Voir"}
/* Deux versions différentes : la personne choisit, l'autre est mise de côté sur ce téléphone */
function accKeep(w){var f=ACF;if(!f||!CM)return;var o=w==="tel"?f.c:S;if(!cKeep(o)){toast("Stockage plein, rien n’a changé");return}ACF=null;
 if(w==="tel"){CM.rev=f.rev;CM.dirty=1;cmS()}else cAdopt(f.c,f.rev);
 accClose();toast("C’est fait");cloudSync()}
function bkOld(){try{var o=JSON.parse(localStorage.getItem(BKK)||"null");return o&&Array.isArray(o.items)?o:null}catch(e){return null}}
function accSwap(){var o=bkOld();if(!o)return;if(!cKeep(S)){toast("Stockage plein, rien n’a changé");return}var r=CM?CM.rev:0;cAdopt(o,r);if(CM){CM.dirty=1;CM.h="";cmS();cloudSync()}toast("Versions échangées")}
async function accOut(){if(ACB)return;ACB=true;toast("Déconnexion…");try{if(CM&&CM.dirty&&!ACF&&!CM.out)await cloudSync()}catch(e){}try{await fbReady();await BFB.logout()}catch(e){}ACB=false;CM=null;ACF=null;cmS();cst("local");try{localStorage.setItem(LATK,String(Date.now()))}catch(e){}render();toast("Déconnecté")}
async function accVer(){try{await fbReady();var u=BFB.user();if(u){await BFB.reload();if(u.emailVerified){CM.ver=1;cmS();render();toast("E-mail confirmé");return}await BFB.verify();toast("E-mail envoyé")}else toast("Reconnecte-toi d’abord")}catch(e){toast(/too-many/.test(String(e&&e.code))?"Attends un peu avant de renvoyer":"Envoi impossible")}}
/* Suppression : mot de passe, puis doigt maintenu 1,2 s ; relâcher annule */
var HT=0;
function holdOn(b,ev){if(ACB)return;if(ev&&ev.preventDefault)ev.preventDefault();b.classList.add("hold");clearTimeout(HT);HT=setTimeout(function(){b.classList.remove("hold");accDel()},1200)}
function holdOff(b){clearTimeout(HT);b.classList.remove("hold")}
async function accDel(){if(ACB)return;var p=(document.getElementById("ac-p")||{}).value||"",w=!!(document.getElementById("ac-w")||{}).checked;accMsg("");if(!p){accMsg("Entre ton mot de passe.");return}
 var a=atGet();if(a.u>Date.now()){accMsg("Trop d’essais. Réessaie dans "+Math.ceil((a.u-Date.now())/1000)+" secondes.");return}
 accBusy(true,"Suppression…");clearTimeout(pend);
 try{if(SYN)await SYN;await fbReady();if(!BFB.user()){accBusy(false);accMsg("Reconnecte-toi d’abord, puis recommence.");return}await BFB.erase(p);atOk()}
 catch(e){accBusy(false);if(/invalid-credential|wrong-password/.test(String(e&&e.code)))atFail();accMsg(accErr(e));return}
 ACB=false;CM=null;ACF=null;cmS();cst("local");
 if(w){try{Object.keys(localStorage).forEach(function(k){if(k.indexOf("budget-")===0)localStorage.removeItem(k)})}catch(e){}save=function(){};location.reload();return}
 try{localStorage.setItem(LATK,String(Date.now()))}catch(e){}accClose();toast("Compte supprimé")}
/* Fenêtres */
function acMail(){return '<label for="ac-m">E-mail</label><input id="ac-m" type="email" autocomplete="username" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value="'+esc(ACM)+'">'}
function acPass(l,ac){return '<label for="ac-p">'+l+'</label><div class="acp"><input id="ac-p" type="password" autocomplete="'+ac+'" autocapitalize="none" enterkeyhint="go"><button type="button" class="ace" onclick="accEye(this)">Voir</button></div>'}
function acRows(s){return [["Charges et abonnements",s.ch],["Dépenses notées",s.dep],["Objectifs d’épargne",s.obj]].filter(function(x){return x[1]>0}).map(function(x){return '<div><i></i><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join("")}
function acVer(o,t,w){var s=cSum(o),l=[];if(s.ch)l.push(s.ch+" charge"+(s.ch>1?"s":""));if(s.dep)l.push(s.dep+" dépense"+(s.dep>1?"s":""));if(s.obj)l.push(s.obj+" objectif"+(s.obj>1?"s":""));
 return '<button class="acv" onclick="accKeep(\''+w+'\')"><b>'+t+'</b><span>'+(o.ts?"Modifié "+cmWhen(o.ts):"Date inconnue")+'</span><span>'+(l.join(", ")||"Presque vide")+'</span></button>'}
function accH(){if(!ACV)return"";var h="",er='<p class="ace2" id="ac-e" role="alert" hidden></p>',n=SET().name,x='<div class="acx"><button class="x" onclick="accClose()" aria-label="Fermer">'+ic("x",18)+'</button></div>';
 if(ACV==="inv"){var s=cSum(S),r=acRows(s);
  h='<h2>'+(r?"On garde tout"+(n?", "+esc(n):""):"Change de téléphone, pas de budget")+'</h2><p>'+(r?"Crée ton compte Berinserg : ton budget est copié en ligne, sans rien retirer de ce téléphone.":"Un compte Berinserg garde une copie en ligne de ton budget. Tu le retrouves si tu perds ton téléphone ou si tu en changes.")+'</p>'+(r?'<div class="acl">'+r+'</div>':'')+'<div class="acb"><button class="b1" onclick="accOpen(\'new\')">Créer mon compte</button><button class="b2" onclick="accLater()">Plus tard</button><button class="b3" onclick="accOpen(\'in\')">J’ai déjà un compte</button></div>'}
 else if(ACV==="new")h=x+'<h2>Ton compte Berinserg</h2><p>Un e-mail et un mot de passe, rien d’autre.</p><form onsubmit="return accSend(event),false" novalidate>'+acMail()+acPass("Mot de passe (8 caractères minimum)","new-password")+er+'<div class="acb"><button class="b1" id="ac-b">Créer mon compte</button><button type="button" class="b3" onclick="accGo(\'in\')">J’ai déjà un compte</button></div></form><p class="acn">Ton budget sera copié chez Google Firebase, à Paris. <a href="https://berinserg.github.io/#cf" target="_blank" rel="noopener">Confidentialité</a></p>';
 else if(ACV==="in")h=x+'<h2>Content de te revoir</h2><p>Connecte-toi pour retrouver ton budget.</p><form onsubmit="return accSend(event),false" novalidate>'+acMail()+acPass("Mot de passe","current-password")+er+'<div class="acb"><button class="b1" id="ac-b">Me connecter</button><button type="button" class="b3" onclick="accGo(\'reset\')">Mot de passe oublié</button>'+(CM?'':'<button type="button" class="b3" onclick="accGo(\'new\')">Créer un compte</button>')+'</div></form>';
 else if(ACV==="reset")h=x+'<h2>Nouveau mot de passe</h2><p>Reçois un e-mail avec un lien pour en choisir un autre. Ton budget n’est pas touché.</p><form onsubmit="return accSend(event),false" novalidate>'+acMail()+er+'<div class="acb"><button class="b1" id="ac-b">Envoyer l’e-mail</button><button type="button" class="b3" onclick="accGo(\'in\')">Retour</button></div></form>';
 else if(ACV==="sent")h='<h2>Regarde tes e-mails</h2><p>Si un compte existe avec cette adresse, un lien vient de partir. Pense aussi aux indésirables.</p><div class="acb"><button class="b1" onclick="accOpen(\'in\')">Me connecter</button></div>';
 else if(ACV==="ok")h='<h2>'+(CS==="ok"?"Ton budget est à l’abri":"Ton compte est créé")+'</h2><p>'+(CS==="ok"?"Il est copié en ligne et se met à jour tout seul. Rien ne change dans l’app.":"La copie en ligne partira toute seule dès que possible. Ton budget reste sur ce téléphone.")+'</p><p>Un e-mail vient de partir pour confirmer ton adresse. Pense aussi aux indésirables.</p><div class="acb"><button class="b1" onclick="accClose()">Continuer</button></div>';
 else if(ACV==="conf"&&ACF)h='<h2>Quel budget veux-tu garder ?</h2><p>Celui de ce téléphone et celui de ton compte sont différents. L’autre sera mis de côté sur ce téléphone, dans Réglages.</p>'+acVer(S,"Celui de ce téléphone","tel")+acVer(ACF.c,"Celui de mon compte","cpt")+'<div class="acb"><button class="b3" onclick="ACF=null;accClose();cst(\'err\')">Décider plus tard</button></div>';
 else if(ACV==="del")h=x+'<h2>Supprimer ton compte</h2><p>Ton compte Berinserg et tout ce qu’il garde en ligne sont effacés, sans retour possible.</p><input type="email" autocomplete="username" value="'+esc(CM?CM.mail:"")+'" hidden>'+acPass("Mot de passe","current-password")+'<label class="acc"><span>Effacer aussi le budget de ce téléphone</span><input type="checkbox" id="ac-w"></label>'+er+'<div class="acb"><button class="b1 bdel" id="ac-b" onpointerdown="holdOn(this,event)" onpointerup="holdOff(this)" onpointerleave="holdOff(this)" onpointercancel="holdOff(this)" onkeydown="if((event.key===\'Enter\'||event.key===\' \')&&!event.repeat)holdOn(this,event)" onkeyup="holdOff(this)" oncontextmenu="return false"><span>Maintiens pour supprimer</span></button><button class="b2" onclick="accClose()">Garder mon compte</button></div>';
 else return"";
 return '<div class="sheet acs"><div class="card acw" role="dialog" aria-modal="true">'+h+'</div></div>'}
/* Réglages : carte du compte (en haut de la liste) et page du compte */
function accAv(c){var n=(SET().name||(CM&&CM.mail)||"").charAt(0).toUpperCase();return '<span class="av'+(c?" "+c:"")+'" aria-hidden="true">'+(n?esc(n):'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">'+SI.user+'</svg>')+'</span>'}
/* État court : [texte, couleur du voyant] */
function csShort(){if(!CM)return["",""];if(CM.out)return["À reconnecter","w"];if(ACF)return["Un choix t’attend","w"];if(CS==="load")return["Sauvegarde en cours","g"];if(CS==="big")return["Sauvegarde impossible","w"];if(CS==="err"||CM.dirty)return["En attente de réseau","w"];return["Budget sauvegardé"+(CM.at?", "+cmWhen(CM.at).replace("aujourd’hui à ",""):""),"k"]}
function csPill(){var x=csShort();return '<span class="csp '+x[1]+'"><i></i><span>'+x[0]+'</span></span>'}
function csUpd(){var e=document.querySelectorAll("[data-csp]");for(var i=0;i<e.length;i++)e[i].innerHTML=csPill()}
function accHero(){if(CREF||window.claude)return"";
 if(!CM)return '<div class="card ach0"><b>Garde ton budget, même sans ce téléphone</b><p>Un compte gratuit en fait une copie en ligne.</p><div class="acb"><button class="b1" onclick="accOpen(\'new\')">Créer mon compte</button><button class="b3" onclick="accOpen(\'in\')">J’ai déjà un compte</button></div>'+(bkOld()?'<button class="abn" onclick="rgo(\'c\')"><span>Version mise de côté</span>'+ic("right",18)+'</button>':'')+'</div>';
 return '<button class="card ach" onclick="rgo(\'c\')">'+accAv()+'<span class="acht"><b>'+esc(SET().name||"Mon compte")+'</b><span data-csp>'+csPill()+'</span></span>'+CHV+'</button>'}
function accPage(){var o=bkOld(),h="";
 if(!CM)h=accHero();
 else{var x=csShort()[1],r=x==="k"?acRows(cSum(S)):"";
  h='<div class="acp0">'+accAv("xl")+'<h2>'+esc(SET().name||"Mon compte")+'</h2><p class="acm">'+esc(CM.mail)+'</p><span data-csp>'+csPill()+'</span></div>'+
  (x==="w"?'<div class="card acs2"><p id="cst">'+csText()+'</p><div class="acb">'+(CM.out?'<button class="b1" onclick="ACM=CM.mail;accOpen(\'in\')">Me reconnecter</button>':ACF?'<button class="b1" onclick="accOpen(\'conf\')">Choisir</button>':'<button class="b2" onclick="cloudSync().then(function(){render()})">Réessayer</button>')+'</div></div>':'')+
  (CM.ver||CM.out?'':sgrp("",sact("Confirmer mon e-mail","accVer()"),"Utile si tu oublies ton mot de passe."))+
  (r?sgrp("À l’abri en ligne",'<div class="acl">'+r+'</div>'):'')}
 if(o)h+=sgrp("",sact("Reprendre la version mise de côté","accSwap()"),(o.ts?"Modifiée "+cmWhen(o.ts)+". ":"")+"La version actuelle prend sa place.");
 if(CM)h+=sgrp("",sact("Se déconnecter","accOut()","sc"),"Ton budget reste sur ce téléphone.")+'<button class="sdl" onclick="accOpen(\'del\')">Supprimer mon compte et mes données</button>';
 return rgPage("",h)}
