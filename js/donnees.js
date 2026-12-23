/* MonBudget — Données : état de l’app, chargement et enregistrement */
var seeding=true;
var T={income:"Revenus",fixed:"Charges fixes",sub:"Abonnements",klarna:"Paiements en plusieurs fois",var:"Dépenses variables"};
var S={items:[],projects:[],shop:0,buys:[],start:0},cur=0,askNew=false;
/* Protection : si la sauvegarde est illisible, on la met de côté (BADK) et on n’écrit plus rien tant que BAD est rempli. SVF = dernier enregistrement échoué */
var BAD=null,BADK=null,SVF=false;
try{var raw=localStorage.getItem("budget-v1");if(raw){var _p=null;try{_p=JSON.parse(raw)}catch(e){}if(_p&&typeof _p==="object"&&Array.isArray(_p.items))S=_p;else{BAD=raw;try{var _k="budget-v1-secours";if(localStorage.getItem(_k)!==raw){if(localStorage.getItem(_k)!==null)_k+="-"+Date.now();localStorage.setItem(_k,raw)}BADK=_k}catch(e){}}}}catch(e){}
var MN=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
function mk(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")}
function mlabel(k){var a=k.split("-");return MN[+a[1]-1]+" "+a[0].slice(2)}
function mfull(k){var a=k.split("-");return new Date(+a[0],+a[1]-1,1).toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}
function mdiff(a,b){var x=a.split("-"),y=b.split("-");return(+y[0]-+x[0])*12+(+y[1]-+x[1])}
function snap(){if(!S.m){S.m={};S.cur=S.cur||mk(new Date())}var o=S.m[S.cur]||{},n={items:S.items,shop:S.shop,buys:S.buys,start:S.start,caps:S.caps||{}};if(o.proj){n.proj=1;n.sig=o.sig;n.gs=o.gs}S.m[S.cur]=n}
/* QT : changer de mois ne modifie rien, donc pas de message « Enregistré » */
var QT=false;
function save(){snap();var ui=!seeding&&!QT&&!(typeof tour==="number"&&tour>=0);if(BAD){if(ui)toast("Non enregistré");return}if(!seeding)S.ts=Date.now();try{localStorage.setItem("budget-v1",JSON.stringify(S));SVF=false}catch(e){SVF=true}svfUpd();if(ui)toast(SVF?"Non enregistré":undefined);cloudPush()}
function mleft(m,k){var inc=0,dep=0;m.items.forEach(function(i){if(i.type==="income")inc+=est(i);else if(i.type==="var"&&i.cat==="Shopping")dep+=0;else dep+=est(i)});var sp=(m.buys||[]).reduce(function(a,b){return a+b.amount},0)+shopV(m.items),pr=S.projects.reduce(function(a,p){return a+p.monthly},0);var sx=split(m.items);return{inc:inc,earn:sx.reg+sx.pon,remb:sx.rem,pr:pr,left:(k&&fromOn(k))?Math.round((endBal(m,k)-pr)*100)/100:inc-dep-pr-sp}}
function frise(){snap();var now=mk(new Date()),k=S.cur,f=k>now;return '<div class="nav mn"><button onclick="step(-1)" '+(f?'':'disabled ')+'aria-label="Mois précédent">'+ic("left",20)+'</button><div class="mt"><b>'+esc(mfull(k))+'</b>'+(f?'<button class="pvb" onclick="go(\''+now+'\')">Prévision · <b>revenir à '+MON[+now.split("-")[1]-1]+'</b></button>':'')+'</div><button onclick="step(1)" '+(k<limK()?'':'disabled ')+'aria-label="Mois suivant">'+ic("right",20)+'</button></div>'}
function uid(){return Math.random().toString(36).slice(2,9)}
var CATS=["Logement","Énergie","Téléphone et internet","Assurances","Mutuelle","Impôts et taxes","Crédits et prêts","Banque","Transport","Carburant","Abonnements","Courses alimentaires","Restaurants et sorties","Shopping","Beauté et soins","Santé","Sport et fitness","Loisirs","Voyages","Maison","Enfants","Animaux","Éducation et formation","Cadeaux et dons","Paiements en plusieurs fois","Autre"],INC=["Salaire","Aides et allocations","Primes","Revenus exceptionnels","Autres revenus"];
