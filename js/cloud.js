/* MonBudget — Cloud : synchronisation (dans Claude) */
var CREF=null,pend=null,CS="local";
function csText(){return CS==="ok"?"Synchronisé avec ton cloud.":CS==="load"?"Synchronisation en cours…":CS==="err"?"Cloud indisponible pour le moment. Tes données restent sur cet appareil et seront envoyées dès que possible.":"Cloud non connecté. Tes données sont enregistrées sur cet appareil."}
function cst(s){var p=CS;CS=s;var e=document.getElementById("cst");if(e)e.textContent=csText();if(s==="ok"&&p!=="ok")toast("Cloud connecté")}
function cloudPush(){if(!CREF)return;clearTimeout(pend);pend=setTimeout(function(){CREF.set({d:JSON.stringify(S),ts:S.ts||Date.now()}).then(function(){cst("ok")}).catch(function(){cst("err")})},800)}
