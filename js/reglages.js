/* MonBudget — Réglages : pages, options, thème, export */
var EYE0='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',EYE1='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/></svg>';
function SET(){S.set=S.set||{};return S.set}
function hideOn(){return false}
function cardOn(k){var c=(S.set&&S.set.cards)||{};return c[k]!==false}
function thr(){var v=S.set&&S.set.thr;return(v>=50&&v<=95?v:80)/100}
function applyTheme(){var r=document.documentElement;if(!r||!r.setAttribute)return;var t=(S.set&&S.set.theme)||"auto";if(t==="auto")r.removeAttribute("data-theme");else r.setAttribute("data-theme",t);if(r.classList)r.classList.toggle("hide",hideOn())}
function tgHide(){SET().hide=!hideOn();save();render()}
function setTheme(v){SET().theme=v;save();render()}
function tgCard(k){var s=SET();s.cards=s.cards||{};s.cards[k]=!cardOn(k);save();render()}
function setThr(v){SET().thr=+v;save();render()}
function setLow(v){SET().low=Math.max(0,num(v));save();render()}
function tgCarry(){var s=SET();s.carry=s.carry===false;save();render()}
function exportCsv(){snap();var L=["Mois;Type;Nom;Catégorie;Montant;Fréquence;Jour"],T={income:"Revenu",fixed:"Charge fixe",sub:"Abonnement",klarna:"Paiement en plusieurs fois","var":"Dépense"},F={m:"Mensuel",w:"Hebdo",y:"Annuel",d:"Quotidien",u:"Ponctuel"},K={reg:"Revenu régulier",pon:"Revenu ponctuel",remb:"Remboursement"},q=function(s){return '"'+String(s==null?"":s).replace(/"/g,'""')+'"'},n=function(x){return String(x||0).replace(".",",")};
 Object.keys(S.m).sort().forEach(function(k){var m=S.m[k];if(m.proj)return;(m.items||[]).forEach(function(i){var kd=i.type==="income"?K[ik(i)]:(T[i.type]||i.type);L.push([k,q(kd),q(i.name),q(i.cat||""),n(i.amount),F[i.freq]||"",i.day||""].join(";"))});(m.buys||[]).forEach(function(b){L.push([k,q("Achat shopping"),q(b.name),q("Shopping"),n(b.amount),"Ponctuel",b.day||""].join(";"))})});
 dlSave("monbudget.csv","﻿"+L.join("\r\n"),"Export prêt")}
var rg=null,CHV=ic("right",18),BCK=ic("left",16);
/* Icônes des Réglages : une couleur par thème (budget, rappels, app, aide) */
var SI={tag:'<path d="M4 5.5v6L12.5 20l7.5-7.5L11.5 4h-6A1.5 1.5 0 0 0 4 5.5z"/><circle cx="8.6" cy="8.6" r="1.1"/>',carry:'<path d="M4 12h14"/><path d="M13 6.5l5.5 5.5-5.5 5.5"/>',extra:'<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><path d="M16.75 13.5V20M13.5 16.75H20"/>',bell:'<path d="M6 17h12l-1.6-2.2v-4a4.4 4.4 0 0 0-8.8 0v4L6 17z"/><path d="M10 20a2 2 0 0 0 4 0"/>',gauge:'<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l3.5-5"/>',user:'<circle cx="12" cy="8.5" r="3.7"/><path d="M5 19.5a7 7 0 0 1 14 0"/>',moon:'<path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.700z"/>',home:IC.home,save:'<path d="M12 4v10.5"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19.500h14"/>',help:'<path d="M9 9.200a3 3 0 1 1 4.3 2.700c-.9.450-1.3 1-1.3 2"/><path d="M12 17.800v.1"/>'};
function tile(n,c){return '<i class="tl2 '+c+'"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+SI[n]+'</svg></i>'}
/* Pages : une seule chose par page. rgY garde la position de la liste pour la retrouver au retour */
var rgY=0;
function rgo(k){if(k&&!rg)rgY=window.scrollY||0;rg=k;dir=k?1:-1;anim=true;render();window.scrollTo(0,k?0:rgY)}
/* Ligne : icône, nom, valeur actuelle */
function srow(k,i,c,t,v){return '<button class="srow" onclick="rgo(\''+k+'\')">'+tile(i,c)+'<span class="sn">'+t+'</span><span class="sv">'+(v||"")+'</span>'+CHV+'</button>'}
function stog(o,call,t,d,ico){return '<div class="srow">'+(ico||"")+'<span class="sn">'+t+(d?'<small>'+d+'</small>':'')+'</span><button class="sw'+(o?" on":"")+'" onclick="'+call+'" role="switch" aria-checked="'+o+'" aria-label="'+t+'"></button></div>'}
function sact(t,call,c){return '<button class="srow'+(c?" "+c:"")+'" onclick="'+call+'"><span class="sn">'+t+'</span>'+(c?"":CHV)+'</button>'}
function sgrp(t,b,n){return (t?'<h3 class="sgh">'+t+'</h3>':'')+'<div class="card sg">'+b+'</div>'+(n?'<p class="sgn">'+n+'</p>':'')}
function rgPage(t,body){return '<button class="back" onclick="rgo(null)">'+BCK+'<span>Réglages</span></button>'+(t?'<h2 class="rgt">'+t+'</h2>':'')+body}
var CDS=[["proj","Solde en fin de mois","Combien il te restera"],["ech","Prochaines échéances","Ce qui va entrer et sortir"],["alert","Plafonds presque atteints","Quand une catégorie chauffe"]];
var THN={auto:"Auto",light:"Clair",dark:"Nuit"};
function rgTh(){return(S.set&&S.set.theme)||"auto"}
function rgLow(){return(S.set&&S.set.low)||0}
function rgSub(k){
 if(k==="c")return accPage();
 if(k==="nom")return rgPage("Prénom",sgrp("",'<input class="sin" type="text" maxlength="24" placeholder="Ton prénom" aria-label="Prénom" autocomplete="given-name" autocapitalize="words" enterkeyhint="done" value="'+esc(SET().name||"")+'" onchange="setName(this.value)">',"MonBudget te dit bonjour avec. Laisse vide pour ne rien afficher."));
 if(k==="app")return rgPage("Thème",'<div class="thp" role="group" aria-label="Thème">'+["auto","light","dark"].map(function(v){return '<button class="thb'+(rgTh()===v?" on":"")+'" aria-pressed="'+(rgTh()===v)+'" onclick="setTheme(\''+v+'\')"><span class="thm '+v+'"><i></i><i></i><i></i></span>'+THN[v]+'</button>'}).join("")+'</div><p class="sgn">Auto suit le mode clair ou sombre de ton téléphone.</p>');
 if(k==="home")return rgPage("Cartes de l’Accueil",sgrp("",CDS.map(function(c){return stog(cardOn(c[0]),"tgCard('"+c[0]+"')",c[1],c[2])}).join(""),"Masquer une carte n’efface rien.")+sgrp("Dans Budget",stog(cardOn("abos"),"tgCard('abos')","Total des abonnements","Par mois et par an")+stog(brOn(),"tgBr()","Logos des marques","Icônes de Google pour les marques absentes de l’app"),"Pour afficher un logo, l’app demande l’icône de la marque à Google, qui voit cette marque et ton adresse IP. Jamais tes montants, ni un nom qu’elle ne reconnaît pas."));
 if(k==="fn")return rgPage("Fonctions en plus",sgrp("",stog(on("plusieurs"),"tgOpt('plusieurs')","Paiements en plusieurs fois","Klarna, Alma, PayPal 4x…")+stog(on("couple"),"tgOpt('couple')","Charges à deux","Ta part et celle de l’autre"),"Active seulement ce qui te sert. Désactiver n’efface rien."));
 if(k==="alert")return rgPage("Alertes",sgrp("Plafonds",'<label class="srow"><span class="sn">M’alerter à partir de</span><select onchange="setThr(this.value)">'+[50,60,70,80,90].map(function(v){return '<option value="'+v+'"'+(Math.round(thr()*100)===v?" selected":"")+'>'+v+' %</option>'}).join("")+'</select></label>',"À 80 %, un plafond de 100&nbsp;€ t’alerte dès 80&nbsp;€ dépensés.")+sgrp("Solde",'<label class="srow"><span class="sn">M’alerter sous</span><span class="seu"><input class="d" type="number" min="0" inputmode="decimal" placeholder="0" value="'+(rgLow()||"")+'" onchange="setLow(this.value)">€</span></label>',"Laisse vide pour ne pas être alerté."));
 if(k==="notif"){var q=nfSet("nfSoir",true),nt=ntOn();return rgPage("Rappels",sgrp("Notifications",stog(nt,"ntBasc()","Sur "+ntCet(),"Même app fermée")+(nt?sact("Envoyer un essai","ntEssai()"):""),nt?"Aucun montant ne s’affiche.":ntCpt()?"":"Il faut un compte Berinserg, gratuit.")+sgrp("Ce qu’on te rappelle",stog(q,"tgNf('nfSoir')","Noter mes dépenses",ntTous()?"Chaque soir":"Le soir, si rien n’est noté")+(q?'<label class="srow"><span class="sn">Heure</span><input type="time" value="'+nfTime()+'" onchange="setNfTime(this.value)"></label>'+stog(ntTous(),"tgTous()","Me rappeler chaque soir","Même si j’ai déjà noté une dépense"):'')+stog(nfSet("nfSal",true),"tgNf('nfSal')","Vérifier mes revenus","Le jour où ils arrivent"),"Dans la cloche, et en notification si tu les actives.")+sgrp("Ancien rappel",sact("L’enlever de Calendrier","remCal()")))}
 if(k==="cat"){var C=S.cats||[];return rgPage("Mes catégories",sgrp("",C.map(function(c,j){return '<div class="srow"><span class="sn">'+esc(c)+'</span><button class="sdel" onclick="delCat('+j+')" aria-label="Supprimer '+esc(c)+'">'+ic("x",18)+'</button></div>'}).join("")+'<div class="srow snew"><input class="sin" id="nc" placeholder="Nouvelle catégorie" aria-label="Nouvelle catégorie" enterkeyhint="done" onkeydown="if(event.key===\'Enter\')addCat()"><button class="sadd" onclick="addCat()" aria-label="Ajouter">'+ic("plus",20)+'</button></div>',"Elles s’ajoutent à celles de l’app : logement, courses, transport…"))}
 if(k==="data")return rgPage("Copie et export",(CREF||window.claude?sgrp("",'<p class="stx" id="cst">'+csText()+'</p>'):"")+sgrp("",sact("Exporter pour Excel","exportCsv()"),"Un fichier avec tous tes mois.")+backup());
 if(k==="aide")return rgPage("Aide",sgrp("",sact("Revoir la visite guidée","tourSet(true);tour=0;render()"))+lexH()+'<h3 class="sgh">Aller directement à</h3>'+helpFns());
 return""}
/* Page principale */
function reglages(){
 if(rg){var p=rgSub(rg);if(p)return p}
 var nf=(on("plusieurs")?1:0)+(on("couple")?1:0),nh=CDS.filter(function(c){return cardOn(c[0])}).length,nc=(S.cats||[]).length;
 return accHero()+
 sgrp("Mon budget",srow("cat","tag","t-b","Mes catégories",nc?nc+(nc>1?" ajoutées":" ajoutée"):"")+srow("fn","extra","t-b","Fonctions en plus",nf?nf+(nf>1?" actives":" active"):"Aucune")+stog(!(S.set&&S.set.carry===false),"tgCarry()","Reporter le solde","D’un mois sur l’autre",tile("carry","t-b")))+
 sgrp("Être prévenu",srow("notif","bell","t-r","Rappels",nfSet("nfSoir",true)?nfTime():nfSet("nfSal",true)?"Revenus":"Aucun")+srow("alert","gauge","t-r","Alertes","Dès "+Math.round(thr()*100)+" %"))+
 sgrp("Mon app",srow("nom","user","t-a","Prénom",esc(SET().name||""))+srow("app","moon","t-a","Thème",THN[rgTh()])+srow("home","home","t-a","Cartes de l’Accueil",nh+" sur "+CDS.length))+
 sgrp("Aide et données",srow("aide","help","t-h","Aide","")+srow("data","save","t-h","Copie et export",""))+about()}
function lexH(){var L=[["Reste libre","Ce que tu peux encore dépenser ce mois-ci, une fois tes charges, ton épargne et tes dépenses déduites."],["Solde actuel","L’argent qu’il y a sur ton compte aujourd’hui."],["Solde estimé","Ce que tu auras sur ton compte à la fin du mois, d’après ce qui est déjà prévu (sans tes dépenses du quotidien à venir)."],["Plafond","Le maximum que tu veux dépenser dans une catégorie. L’app te prévient quand tu t’en approches."],["Charges fixes","Ce qui est prélevé chaque mois : loyer, abonnements, assurances."]];
 return '<details class="card sd lex"><summary><span class="sl">Les mots de l’app</span><span class="sr"><span class="vm"></span></span></summary>'+L.map(function(x){return '<div style="margin-top:10px"><b>'+x[0]+'</b><div class="mut" style="margin-top:2px">'+x[1]+'</div></div>'}).join("")+'</details>'}
