/* MonBudget — Démarrage de l’app (toujours chargé en dernier) */
/* Avant le lancement public (voir index.html), rien ne démarre et rien n’est enregistré. */
if(!window.MB_GATE){
(async function(){try{if(!window.claude){if(!CM)cst("local");return};cst("load");var u=await claude.use("user"),d=await claude.use("db");if(!u||!d)return cst("local");var id=await u.id();if(!id)return cst("local");CREF=d.doc("data/users/"+id+"/budget");var s=await CREF.get();if(s.exists){var c=JSON.parse(s.data().d);if(c.noTour||noTourOn()){c.noTour=S.noTour=true;if(tour>=0){tour=-1;render()}}if((c.ts||0)>(S.ts||0)&&(!BAD||BADK)){BAD=null;S=c;if(S.noTour)tour=-1;S.buys=S.buys||[];try{localStorage.setItem("budget-v1",JSON.stringify(S))}catch(e){}seeding=true;go(mk(new Date()));seeding=false;return cst("ok")}}if(!BAD)await CREF.set({d:JSON.stringify(S),ts:S.ts||Date.now()});cst("ok")}catch(e){cst("err")}})();
go(mk(new Date()));
seeding=false;
if(CM&&!CM.dirty){CM.h=cHash(S);cmS()}
try{if(!S.mig1){S.mig1=1;S.adv=S.adv||{};var _d=consData(totals()),_rows={};_d.rows.forEach(function(r){_rows[r.c]=r.a});var _cw=CW.map(function(c){return c[0]}),_take=function(o){Object.keys(o||{}).forEach(function(c){var v=o[c];if(v>0&&(_cw.indexOf(c)<0||v!==_rows[c]))S.adv[c]=v})};Object.keys(S.m||{}).sort().forEach(function(k){_take((S.m[k]||{}).caps)});_take(S.caps);if(S.shop>0&&S.shop!==_rows.Shopping)S.adv.Shopping=S.shop;save()}}catch(e){}
try{if(!S.mig2){S.mig2=1;var _o="Téléphone & internet",_n="Téléphone et internet",_fx=function(a){(a||[]).forEach(function(i){if(i&&i.cat===_o)i.cat=_n})};_fx(S.items);Object.keys(S.m||{}).forEach(function(k){_fx((S.m[k]||{}).items)});if(S.cats)S.cats=S.cats.map(function(c){return c===_o?_n:c});if(S.adv&&S.adv[_o]!==undefined){S.adv[_n]=S.adv[_o];delete S.adv[_o]}save()}}catch(e){}
if(noTourOn())S.noTour=true;
if(BAD){tour=-1;render()}else if(!S.noTour){tourSet(false);tour=0;tourPref(true);render();var _ts=document.getElementById("ts");if(_ts&&_ts.classList)_ts.classList.remove("on")}else if(SET().name===undefined){nameAsk=true;render();nameFocus()}else if(ntVoir()){remAsk=true;render()}else invMaybe();
if(CM)cloudSync();
if(location.hash==="#soir"){try{history.replaceState(null,"",location.pathname)}catch(e){}ntOuvre("soir")}
setTimeout(ntVeille,4000);
/* Hors ligne (service worker) et stockage protégé : seulement sur le site publié, pas dans Claude */
try{if(!window.claude&&location.protocol==="https:"){if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){})}}catch(e){}
}
