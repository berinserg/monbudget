/* MonBudget et Curio — Envoi des notifications (rappels/{uid} pour MonBudget, rappels/{uid}_curio pour Curio). À ajouter au projet Google Apps Script des e-mails Berinserg, dans un fichier « Rap », suivi du contenu de js/heures.js.
   Déclencheur : mbRappels, toutes les 5 minutes (Google limite le temps total par jour, partagé avec Cap). Ne lit que « rappels » (heures, jours, adresses des appareils), jamais un budget ni une progression. */
var MB_BASE = "https://firestore.googleapis.com/v1/projects/berinserg/databases/(default)/documents";
function mbLoc(ms, tz) { return Utilities.formatDate(new Date(ms), tz || "Europe/Paris", "yyyy-MM-dd HH:mm"); }
function mbReq(url, methode, corps) {
  return { url: url, method: methode, contentType: "application/json", payload: JSON.stringify(corps), muteHttpExceptions: true, headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken(), "x-goog-user-project": "berinserg" } };
}
function mbVal(v) {
  if (!v) return undefined;
  if (v.mapValue) { var o = {}, f = v.mapValue.fields || {}; Object.keys(f).forEach(function (k) { o[k] = mbVal(f[k]); }); return o; }
  if (v.arrayValue) return (v.arrayValue.values || []).map(mbVal);
  return "stringValue" in v ? v.stringValue : Number("integerValue" in v ? v.integerValue : v.doubleValue);
}
function mbRappels() {
  var verrou = LockService.getDocumentLock() || LockService.getUserLock();
  if (!verrou.tryLock(1000)) return;
  try {
    var now = Date.now(), champ = { fieldPath: "p" };
    var r = UrlFetchApp.fetchAll([mbReq(MB_BASE + ":runQuery", "post", { structuredQuery: { from: [{ collectionId: "rappels" }], where: { fieldFilter: { field: champ, op: "LESS_THAN_OR_EQUAL", value: { integerValue: String(now) } } }, orderBy: [{ field: champ }], limit: 200 } })])[0];
    if (r.getResponseCode() !== 200) { console.error("Lecture des rappels : " + r.getResponseCode()); return; }
    var L = JSON.parse(r.getContentText()).filter(function (x) { return x.document; }).map(function (x) { return { n: x.document.name, x: mbVal({ mapValue: { fields: x.document.fields } }) }; });
    if (!L.length) return;
    /* Le prochain rappel est noté avant l'envoi : jamais deux fois le même */
    var R = UrlFetchApp.fetchAll(L.map(function (l) { return mbReq("https://firestore.googleapis.com/v1/" + l.n + "?updateMask.fieldPaths=p&currentDocument.exists=true", "patch", { fields: { p: { integerValue: String(ntSuite(l.x, now, mbLoc)) } } }); }));
    var E = [];
    L.forEach(function (l, i) {
      if (R[i].getResponseCode() !== 200) return;
      var M = ntCren(l.x, Math.max(l.x.p, now - 3600000), now, 2, mbLoc).map(function (c) {
        if (/_curio$/.test(l.n)) return c.g === "sem" ? { g: "sem", t: "Ta nouvelle semaine est prête", b: "Six leçons à découvrir." } : { g: "soir", t: "Ta séance est prête", b: "Quelques minutes suffisent." };
        return c.g === "sal" ? { g: "sal", t: "Jour de revenu", b: "Vérifie que le montant de ce mois est le bon." } : { g: "soir", t: "Tes dépenses du jour ?", b: "Note-le en une minute." };
      });
      if (l.x.essai >= l.x.p && now - l.x.essai < 600000) M.push({ g: "essai", t: "C’est bon, ça marche", b: "Tes rappels arriveront ici." });
      Object.keys(l.x.dev || {}).forEach(function (d) {
        var k = l.x.dev[d].k; if (!k) return;
        M.forEach(function (m) { E.push({ l: l, d: d, q: mbReq("https://fcm.googleapis.com/v1/projects/berinserg/messages:send", "post", { message: { token: k, data: m, webpush: { headers: { Urgency: "high", TTL: "3600" } } } }) }); });
      });
    });
    if (!E.length) return;
    var morts = [];
    UrlFetchApp.fetchAll(E.map(function (e) { return e.q; })).forEach(function (r, i) {
      var c = r.getResponseCode(); if (c === 200) return;
      if (c === 404 && /UNREGISTERED/.test(r.getContentText())) morts.push(mbReq("https://firestore.googleapis.com/v1/" + E[i].l.n + "?updateMask.fieldPaths=dev." + E[i].d + "&currentDocument.exists=true", "patch", { fields: {} }));
      else console.error("Envoi : " + c);
    });
    if (morts.length) UrlFetchApp.fetchAll(morts);
  } finally { verrou.releaseLock(); }
}
