/* MonBudget — Téléchargements : fichiers et rappel calendrier (.ics) */
/* Téléchargements : dans Claude via la capacité downloads, ailleurs (GitHub Pages, Safari) via un lien classique */
var DLNS=null;
try{if(window.claude&&claude.use)claude.use("downloads").then(function(d){DLNS=d}).catch(function(){})}catch(e){}
function dlSave(fn,data,okMsg){
 if(window.claude&&claude.use){var p=DLNS?Promise.resolve(DLNS):claude.use("downloads");p.then(function(d){if(!d)return toast("Téléchargement indisponible ici");return d.save({filename:fn,data:data}).then(function(){toast(okMsg)},function(e){var c=e&&e.code;toast(c==="declined"?"Téléchargement annulé":c==="rate_limited"?"Patiente un instant puis réessaie":c==="host_unavailable"?"Ouvre l’app dans un navigateur pour enregistrer le fichier":"Téléchargement impossible ici")})}).catch(function(){toast("Téléchargement impossible ici")});return}
 try{var bl=new Blob([data],{type:/\.ics$/.test(fn)?"text/calendar;charset=utf-8":/\.csv$/.test(fn)?"text/csv;charset=utf-8":"text/plain;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){document.body.removeChild(a)},500);toast(okMsg)}catch(e){toast("Téléchargement impossible ici")}}
