/* Berinserg — e-mails du compte, envoyés depuis berinserg.app@gmail.com.
   Aucune clé secrète ici : le script agit avec les droits du compte Google qui le déploie. */
var PROJET = "berinserg";
var CLE = "AIzaSyBW2LYDOegnoJIB4UXPGN45P0_keVZg1rk"; // clé publique, la même que dans MonBudget
var SITE = "https://berinserg.github.io/";
var API = "https://identitytoolkit.googleapis.com/v1/";

var TEXTES = {
  verify: {
    objet: "Confirme ton e-mail",
    texte: "Un appui et c’est fait. Si tu oublies ton mot de passe, c’est ici que tu pourras en choisir un autre.",
    bouton: "Confirmer mon e-mail",
    pied: ["Tu n’as pas créé de compte Berinserg ?", "Ignore cet e-mail."]
  },
  reset: {
    objet: "Nouveau mot de passe",
    texte: "Un appui et tu en choisis un autre. Tes données ne bougent pas.",
    bouton: "Choisir un mot de passe",
    pied: ["Tu n’as rien demandé ?", "Ignore cet e-mail, rien ne change."]
  }
};

/* À lancer une fois à la main : donne les autorisations et envoie les deux modèles à Berinserg */
function essai() {
  envoyer("verify", "berinserg.app@gmail.com", SITE + "confirme/");
  envoyer("reset", "berinserg.app@gmail.com", SITE);
  var r = appel("projects/" + PROJET + "/accounts:sendOobCode", { requestType: "PASSWORD_RESET", email: "personne@berinserg.invalid", returnOobLink: true }, true);
  if (!r.error || /EMAIL_NOT_FOUND/.test(r.error.message)) Logger.log("Tout est bon.");
  else Logger.log("Accès à Firebase refusé : " + r.error.message);
}

/* Réponses : ok (parti), wait (trop de demandes), sinon MonBudget passe par l'e-mail de secours Firebase */
function doPost(e) {
  var r;
  try { r = traiter(JSON.parse(e.postData.contents)); }
  catch (x) { console.error(String(x)); r = { ok: false }; }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

function traiter(q) {
  var mail;
  if (q.t === "verify") {
    /* L'adresse vient du jeton de connexion, jamais de la demande */
    var u = appel("accounts:lookup?key=" + CLE, { idToken: String(q.id || "") }, false);
    if (!u.users || !u.users[0].email) return { ok: false };
    if (u.users[0].emailVerified) return { ok: true };
    mail = u.users[0].email;
  } else if (q.t === "reset") {
    mail = String(q.mail || "").trim();
    if (mail.length > 254 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(mail)) return { ok: false };
  } else return { ok: false };

  if (!permis(q.t, mail)) return { ok: false, wait: true };
  if (MailApp.getRemainingDailyQuota() < 3) return { ok: false };

  var o = appel("projects/" + PROJET + "/accounts:sendOobCode", {
    requestType: q.t === "verify" ? "VERIFY_EMAIL" : "PASSWORD_RESET", email: mail, returnOobLink: true
  }, true);
  /* Adresse inconnue : même réponse que si elle existait */
  if (o.error && /EMAIL_NOT_FOUND/.test(o.error.message)) return { ok: true };
  if (!o.oobLink) { console.error(JSON.stringify(o.error || "sans lien")); return { ok: false }; }

  var lien = o.oobLink;
  if (q.t === "verify") {
    var c = /[?&]oobCode=([^&]+)/.exec(lien);
    if (!c) return { ok: false };
    lien = SITE + "confirme/?c=" + c[1];
  } else lien = lien.replace(/([?&])lang=[^&]*/, "$1lang=fr");
  envoyer(q.t, mail, lien);
  return { ok: true };
}

/* Une demande par minute et cinq par tranche de 6 h, pour chaque adresse */
function permis(t, mail) {
  var k = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t + mail.toLowerCase()));
  var c = CacheService.getScriptCache(), n = Number(c.get("n" + k)) || 0;
  if (c.get("m" + k) || n >= 5) return false;
  c.put("m" + k, "1", 60);
  c.put("n" + k, String(n + 1), 21600);
  return true;
}

function appel(chemin, corps, admin) {
  var h = admin ? { Authorization: "Bearer " + ScriptApp.getOAuthToken(), "x-goog-user-project": PROJET } : {};
  return JSON.parse(UrlFetchApp.fetch(API + chemin, {
    method: "post", contentType: "application/json", headers: h, payload: JSON.stringify(corps), muteHttpExceptions: true
  }).getContentText());
}

function envoyer(t, mail, lien) {
  var x = TEXTES[t];
  MailApp.sendEmail({
    to: mail, name: "Berinserg", subject: x.objet,
    body: x.texte + "\n\n" + x.bouton + " : " + lien + "\n\n" + x.pied.join(" ") + "\n\nBerinserg\n" + SITE,
    htmlBody: page(x, lien)
  });
}

function page(x, lien) {
  var P = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
  var l = lien.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  /* gs et gd : gardent le texte clair lisible quand Gmail inverse les couleurs la nuit */
  function clair(h) { return '<div class="gs"><div class="gd">' + h + "</div></div>"; }
  return '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>' + x.objet + "</title><style>" +
    "u + .corps .gs{background:#000;mix-blend-mode:screen}u + .corps .gd{background:#000;mix-blend-mode:difference}" +
    "@media (prefers-color-scheme:dark){.fond{background-color:#0b0b0d!important}.bas,.bas a{color:#9a9aa6!important}}" +
    '</style></head><body class="corps fond" style="margin:0;padding:0;background-color:#f3f3f8">' +
    '<div style="display:none;max-height:0;overflow:hidden">' + x.texte + "</div>" +
    '<table role="presentation" class="fond" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f3f3f8"><tr><td align="center" style="padding:16px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:440px"><tr>' +
    '<td align="center" bgcolor="#16133a" style="border-radius:28px;padding:52px 28px 32px;background-color:#16133a;background-image:radial-gradient(90% 90% at 25% 0%,rgba(123,108,246,.6),rgba(123,108,246,0)),linear-gradient(160deg,#2f2873 0%,#16133a 60%,#0d0c1c 100%)">' +
    '<img src="' + SITE + 'confirme/b.png" width="36" height="56" alt="Berinserg" style="display:block;border:0;color:#ffffff">' +
    '<div style="height:36px;line-height:36px;font-size:0">&nbsp;</div>' +
    clair('<h1 style="margin:0;padding:0 0 12px;' + P + 'font-size:28px;line-height:34px;font-weight:700;letter-spacing:-.8px;color:#ffffff">' + x.objet + "</h1>" +
      '<p style="margin:0;' + P + 'font-size:16px;line-height:24px;color:#c9c9ea">' + x.texte + "</p>") +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:32px 0"><tr><td align="center" bgcolor="#ffffff" style="border-radius:26px;background-color:#ffffff">' +
    '<a href="' + l + '" style="display:block;padding:14px 16px;border-radius:26px;' + P + 'font-size:16px;line-height:24px;font-weight:600;color:#16133a;text-decoration:none">' + x.bouton + "</a></td></tr></table>" +
    clair('<p style="margin:0;' + P + 'font-size:13px;line-height:20px;color:#a5a4cf">' + x.pied.join("<br>") + "</p>") +
    '</td></tr><tr><td align="center" class="bas" style="padding:20px 0;' + P + 'font-size:13px;line-height:20px;color:#6b6b73">' +
    '<a href="' + SITE + '" style="color:#6b6b73;text-decoration:none">Berinserg</a> &nbsp;·&nbsp; <a href="' + SITE + '#cf" style="color:#6b6b73;text-decoration:none">Confidentialité</a>' +
    "</td></tr></table></td></tr></table></body></html>";
}
