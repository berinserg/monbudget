// Fabrique js/icones.js : node outils/icones.mjs (après « npm i simple-icons » hors du dépôt, chemin dans SI)
// Prend les noms « @... » de js/marques.js. OV : [fond, couleur du signe, marge autour du signe (sur 24), négative = le signe déborde]
import fs from 'fs';
const si=await import(process.env.SI||'simple-icons');
const by={};Object.values(si).forEach(x=>{if(x&&x.slug)by[x.slug]=x});
const OV={spotify:['#0b0b0b','#1ed760',-2.4],facebook:['#fff','#0866ff',-2.4],orange:['#fff','#ff7900',0],netflix:['#0b0b0b','#e50914',6],
 instagram:['radial-gradient(circle at 28% 105%,#fd5 0,#ff543e 45%,#c837ab 72%,#5b51d8 110%)','#fff',5.5],
 icloud:['linear-gradient(#5fb4ff,#2f7df0)','#fff',4.5],googlegemini:['linear-gradient(135deg,#4285f4,#9b72cb 60%,#d96570)','#fff',5.5],
 hbomax:['#000','#fff',3],mcdonalds:['#da291c','#ffc72c',6],paypal:['#003087','#fff',6]};
const lum=h=>{const n=parseInt(h,16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11};
const L=[...new Set([...fs.readFileSync('js/marques.js','utf8').matchAll(/>@([a-z0-9]+)/g)].map(m=>m[1]))];
const out=L.map(s=>{const i=by[s];if(!i)throw Error(s);const o=OV[s]||['#'+i.hex.toLowerCase(),lum(i.hex)>190?'#17151f':'#fff',/^(philipshue|ring|zara|samsung|garmin|lequipe|wix|zoom|uber|ionos|ebay|bereal|plex|ea|audi|dacia|visa)$/.test(s)?4:6],m=o[2],w=24+2*m;
 return JSON.stringify(s)+':'+JSON.stringify([o[0],o[1],`${-m} ${-m} ${w} ${w}`,i.path])});
fs.writeFileSync('js/icones.js',"/* MonBudget — Dessins des marques rangés dans l'app. Fichier fabriqué par outils/icones.mjs (source : simple-icons, CC0), ne pas modifier à la main.\n   Les marques restent la propriété de leurs titulaires. clé = [fond, couleur du signe, cadrage, dessin] */\nvar BRI={\n"+out.join(',\n')+'\n};\n');
console.log(L.length,fs.statSync('js/icones.js').size);
