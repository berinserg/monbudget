# Compte Berinserg : outils

- `firestore.rules` : règles de sécurité, à coller dans Firebase › Firestore › Règles. Le dépôt ne les publie pas tout seul.
- `firebase-src.js` : source de `js/firebase.js`. Pour le régénérer dans un dossier vide :
  `npm i firebase esbuild` puis
  `npx esbuild firebase-src.js --bundle --minify --format=iife --target=es2020 --legal-comments=none --outfile=firebase.js`

La configuration Firebase de `js/cloud.js` n'est pas secrète : ce sont les règles qui protègent les données. Ne jamais mettre ici de fichier « compte de service ».
