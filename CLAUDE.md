# MonBudget — plan du dépôt

App de budget mensuel Berinserg, publiée sur GitHub Pages : https://berinserg.github.io/monbudget/

## Fichiers

- `index.html` : structure de la page (écran d'ouverture, en-tête, onglets) et ordre de chargement des scripts.
- `style.css` : le style propre à l'app.
- `commun.css` : les bases communes à toutes les apps Berinserg (refonte 2027) : couleurs jour et nuit, fond, voile du haut, barre d'onglets, 3 niveaux de cartes et de boutons, champs, cloche, Nouveautés. L'app fournit `--fond` (style.css). Exactement le même fichier dans Curio et MonBudget : le recopier dans l'autre dépôt à chaque changement et publier les deux ensemble.
- `assets/apple-touch-icon.png` : icône de l'app (identique au logo dans l'app).
- `manifest.webmanifest` + `assets/icon-192.png`, `assets/icon-512.png` : installation sur l'écran d'accueil.
- `assets/lancement/` : écrans de lancement iPhone, unis #141233 (nuit) ou #f6f4fd (`jour-*`) (évitent l'écran blanc avant l'ouverture).
- `assets/b-nacre.webp` : B en relief de l'ouverture, 36 vues superposées (`js/ouverture.js`, style dans `commun.css`). De jour : `assets/b-indigo.webp`, même image teintée. Le jour ou la nuit est décidé avant l'affichage par le petit script d'index.html (classe `sp-jour`), couleurs en variables sur `#splash` (style.css).
- `assets/fond-jour.webp`, `fond-nuit.webp` (et `-mac` dès 900 px) : fond de l'app et de l'ouverture, la même image au même endroit. Le haut est uni sur 40 px, de la couleur de la zone de l'heure (`--co-haut`, `--m` dans `#splash`) : si l'une change, changer l'autre.
- `assets/portefeuille.webp` (Accueil), `assets/cible.webp` (Objectifs) : objets 3D, un seul par écran.
- `sw.js` : hors ligne (réseau d'abord, copie locale si pas de réseau).

## Refonte 2027 (branche `refonte`, sortie le 12 janvier 2027)

- Visuelle : ni le fonctionnement ni les données ne changent. Modèles : artefact « Modèles 3D Berinserg », dossier `refonte/`.
- Séance 1 faite (27 déc. 2026) : bases communes, ouverture, Accueil. Mois en titre à gauche, flèches à droite (choix de Loris, prime sur les maquettes), aussi dans Budget.
- Séance 2 faite (27 déc. 2026) : Budget (`.hero.cons`), Objectifs (`.hero.obj`, `assets/cible.webp`), Bilan.
- Séance 3 faite (27 déc. 2026) : Réglages (`body.pg` = page d'un réglage, sans en-tête ni onglets), cloche, fenêtres (`.nfh` titre et croix, `.fld` champ), compte et visite. Tout leur style est à la fin de `commun.css`, prêt pour Curio.
- Petits gestes de Curio repris (27 déc. 2026, fin de `style.css`) : pastille `.tpill` des onglets (`--ti`), interrupteur écrasé (`.sq`), action réussie (`winP(sélecteur)` : la ligne notée s’éclaire dès qu’elle est à l’écran). Pas d’icône qui change dans l’app, donc pas de fondu.
- Vérifié par Loris sur iPhone le 28 déc. 2026 (compte, connexion et mot de passe oublié compris), sur https://essai.berinserg.fr/ : dépôt berinserg/essai, copie des deux branches `refonte`, données du téléphone séparées mais vrais comptes. À retirer après la sortie.
- Reste : compte obligatoire du 19 janvier.
- Finitions faites (28 déc. 2026), communes aux deux apps (`commun.css`) : 5 tailles de texte ; texte posé sur le fond en `--co-sur` ; la nuit, halo calmé (`--co-calme`) dans les Réglages, le compte et la présentation, liseré `--co-lis` sur les cartes et les champs ; fenêtres aux mêmes marges, celles avec un champ en bas, les questions au milieu ; `hautC` (index.html) donne à la zone de l'heure la couleur du thème choisi dans l'app.
- Cartes en verre transparent (31 déc. 2026, choix de Loris) : toutes les cartes laissent voir le fond, bord en `--ve-bord` (ombre intérieure, sans `backdrop-filter`, pour rester fluide). Carte principale (`.hero`) : objet 3D entier, avec la même image floutée derrière le texte (`.hglow`). Restent pleins : boutons, champs, fenêtres. Textes à lire (leçons, exercices) : `--co-lire`, plus voilé.
- E-mail du compte : vérifié en quittant le champ (`mlOk`, `mlErr`, `mlOut`, `mlIn` dans `compte.js`, identiques dans les deux apps).
- À la sortie : numéro dans `nouveautes.js` et `CV` de `sw.js`, `commun.css` recopié dans Curio, contact@berinserg.fr.

## Code (`js/`), un fichier par fonctionnalité

| Fichier | Rôle |
|---|---|
| donnees.js | État de l'app (`S`), chargement et enregistrement (localStorage `budget-v1`), utilitaires de dates |
| mois.js | Passage d'un mois à l'autre, report, nouveau mois. Mois à venir (`proj`) : refaits depuis le mois d'avant par `ensure` ; s'ils ont été retouchés, `mergeM` garde seulement les retouches. `o` d'une ligne = identifiant d'origine, conservé de mois en mois |
| calculs.js | Montant effacé sur une ligne (`mtVide` : l’ancien revient), totaux, reste libre, achats, paiements en plusieurs fois |
| echeances.js | Fréquences, calendrier des opérations, solde prévu |
| revenus.js | Revenus réguliers, ponctuels, remboursements |
| icones.js | Dessins des marques rangés dans l’app (`BRI`), tirés de simple-icons (CC0), fabriqués par `outils/icones.mjs`, puis cadrés par `outils/cadrage.py` (aussi les dessins maison : `LGV`) |
| marques.js | Marques reconnues (`BRL` : mots > `@dessin` de icones.js, ou site > réglage de remplissage). Pour les sites : icône officielle via le service d’icônes de Google, posées par-dessus le logo maison ; interrupteur `set.brl` |
| logos.js | Logos des charges : dessins (`LG`), mots reconnus (`LGW`), catégories (`LGC`), image choisie (`S.logos`, clé `lg` de la charge) |
| calendrier.js | Vue Calendrier des charges fixes (`calBody`), envol des logos (`calV`), feuille souple (`CT`, `calDraw`) tournée seulement avec les flèches (`calTurn`) |
| abonnements.js | Abonnements et charges |
| budget.js | Sections et cartes de l'onglet Budget, budget à deux |
| conseil.js | Conseil budgétaire, plafonds par catégorie |
| objectifs.js | Projets d'épargne, plan, versements, paliers fêtés |
| bilan.js | Onglet Bilan, bilan du mois écoulé, habitudes, tuiles |
| prevision.js | Carte « Tes prochains mois » (Bilan), estimation des dépenses du quotidien (`dqGet`, réglage `set.dq`) retirée des montants futurs à l’affichage (`dqAdj`), jamais des données |
| categories.js | Listes de catégories, catégories perso |
| saisie.js | Ajout rapide, formulaires d'ajout, dépenses récentes |
| edition.js | Modifier ou supprimer une dépense |
| solde.js | Carte du solde, mouvements, projection de fin de mois |
| accueil.js | Cartes de l'onglet Accueil, raccourcis, alertes |
| serie.js | Série de saisie (avec joker) |
| prenom.js | Demande du prénom, salutation |
| interface.js | Toasts, annulation, palette, petits éléments communs |
| guidage.js | Met en avant la case suivante à remplir |
| clavier.js | Clavier iPhone : garde le champ visible |
| gestes.js | Montant qui défile (`data-cnt` + `data-v`, lancé par `cntAll` à chaque `render`), ligne à glisser pour effacer (`data-swd="b\|id"` ou `"i\|id"`) |
| socle.js | Socle Berinserg : fond figé sous les feuilles, rebond élastique dans les fenêtres, fenêtres et sections qui entrent et sortent en fondu (focus), glisser à gauche pour effacer une notif. Les fenêtres qui se ferment restent 0,25 s avec la classe `fx-out` : tester `.sheet:not(.fx-out)` pour savoir si une fenêtre est ouverte |
| navigation.js | Onglets et balayage entre onglets |
| rendu.js | Dessin de l'écran (`render`), onglets, icônes, carte « À propos » |
| cloche.js | Centre de notifications (cloche) |
| nouveautes.js | Numéro de version (`MB_V`) et notes de mise à jour (`MB_NEWS`) |
| heures.js | Heures des notifications (`ntSuite`, `ntCren`), partagé avec le script d’envoi |
| rappel.js | Notifications même app fermée : inscription de l’appareil (`ntActive`), envoi des changements (`ntMaj`), fenêtre au premier lancement (`remH`) |
| assistant.js | Assistant de démarrage (3 questions) |
| guide.js | Visite guidée (`tourSet` : 4 étapes au premier lancement, guide complet dans l’Aide) et démos |
| sauvegarde.js | Copie et restauration des données, rappel de sauvegarde |
| telechargements.js | Téléchargements de fichiers (export) |
| cloud.js | Sauvegarde en ligne du compte Berinserg (Firebase), synchronisation dans Claude |
| compte.js | Compte Berinserg : invitation, création, connexion, choix entre deux versions, suppression |
| firebase.js | Module Firebase fabriqué (ne pas modifier à la main, voir `outils/LISEZMOI.md`), chargé seulement si besoin |
| reglages.js | Réglages : liste (`srow` = ligne avec icône et valeur, `sgrp` = groupe, `stog` = interrupteur), une page par réglage (`rgo`), thème, export CSV |
| migrations.js | Mises à niveau des données enregistrées, exécutées au chargement |
| demarrage.js | Démarrage de l'app |
| ouverture.js | Animation d'ouverture (logo B qui rejoint l'en-tête) |

## Compte Berinserg

- Données en ligne : `users/{uid}/apps/monbudget` = `d` (le budget en texte), `ts`, `rev` (+1 à chaque écriture). Règles : `outils/firestore.rules`.
- On n’écrit en ligne que si `rev` n’a pas bougé. Deux versions différentes : la personne choisit, l’autre va dans `budget-v1-avant-cloud`.
- Création et connexion : plein écran (`accF`, `accV`, liste `AFS`), un écran remplace l’autre sans `render()` (`accSwapV`) ; choix de version et suppression restent des fenêtres (`accH`).
- `budget-cloud` (localStorage) relie ce téléphone au compte. Jamais de mot de passe enregistré par l’app.
- Un réglage propre au téléphone, ou qui change tout seul, doit être ignoré dans `cHash`.

- E-mails (confirmation, mot de passe oublié) : `accMail` dans `compte.js` appelle le script Google Apps Script (`MAILS`, source dans `outils/mails/`), et repasse par les e-mails Firebase si le script échoue. Le lien de confirmation ouvre https://berinserg.fr/confirme/, celui du mot de passe https://berinserg.fr/motdepasse/ (dépôt berinserg/site).
- Icônes des apps en verre plat : `appTile` dans `compte.js` (aussi dans la visite). B en relief immobile : `.b3d`, `assets/b-nacre-fixe.webp` la nuit, `b-indigo-fixe.webp` le jour (dernière vue de `b-nacre.webp`).

## Notifications

- En ligne : `rappels/{uid}` = `dev` (adresses des appareils), `soir`, `sal` (jours du mois), `fait` (dernier jour noté), `tz`, `p` (prochain envoi, en ms). Jamais un montant, un nom ou une charge.
- `outils/rappels/envoi.gs` + `js/heures.js` : à coller dans le fichier « Rap » du projet Apps Script des e-mails, déclencheur `mbRappels` toutes les 5 minutes. Il ne lit que les rappels arrivés à l’heure (`p`), jamais `users/`. Changer `heures.js` = recoller aussi dans Google.
- « Me rappeler chaque soir » (`set.nfTous`) : l’app envoie `fait` vide, donc le rappel part toujours ; `sw.js` adapte le texte si la journée est notée (cache `budget-notifs`).
- Textes affichés : `NT` dans `sw.js`, qui remplace ceux d’envoi.gs (rien à recoller dans Google pour les changer). 30 signes au plus par ligne.
- Sur iPhone, seulement depuis l’icône de l’écran d’accueil. `budget-notifs` (localStorage) est propre au téléphone.
- Toute suppression de compte, dans n’importe quelle app, doit aussi effacer `rappels/{uid}` et `rappels/{uid}_curio` (fait par `erase` de firebase.js).
- Curio : même script et mêmes règles, avec `rappels/{uid}_curio`. `heures.js` et `firebase.js` sont identiques dans les deux dépôts.

## Règles

- Scripts classiques partagés en global (pas de modules) : toute fonction est visible partout.
- Ordre de chargement dans `index.html` : `migrations.js`, puis `demarrage.js`, puis `ouverture.js` restent toujours les derniers.
- Un fichier de fonctionnalité ne doit rien exécuter au chargement à part déclarer des fonctions, des variables à valeur fixe et des écouteurs d'événements.
- Ne jamais changer la clé `budget-v1` ni la forme des données sans migration dans `migrations.js` : les données des utilisateurs doivent rester intactes.
- Nouvelle fonction : la mettre dans le fichier de sa fonctionnalité, ou créer un nouveau fichier et l'ajouter dans `index.html` avant `migrations.js`.
- Protection des données : si `BAD` est rempli (sauvegarde illisible, copie mise de côté sous `budget-v1-secours`), rien ne doit écrire `budget-v1` ni le cloud. `SVF` signale un enregistrement échoué (bandeau sur l’Accueil).
- Service worker : à chaque version, mettre le même numéro dans `CV` de `sw.js` ; tout nouveau fichier js doit aussi être ajouté à la liste `F` de `sw.js`.
- Version : numéro X.Y.Z dans `nouveautes.js`, notification seulement pour les vraies mises à jour.
- Tailles de texte : 13, 15, 17, 20 et 24 px, rien d'autre pour les textes. Exceptions : 36 et 52 px (grands chiffres, nom de l'app), 12 px (pastilles de nombre, onglets sous 350 px de large). Jamais moins de 12 px, sauf dans les petites illustrations (mini-cartes, démos). Champs : 17 px (sous 16, l'iPhone zoome). Zones d'appui : 44 px minimum.
