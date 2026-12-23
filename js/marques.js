/* MonBudget — Logos des marques. « @nom » : dessin rangé dans l'app (icones.js), sans rien demander à personne.
   Sinon, un site : icône officielle affichée par-dessus le logo maison.
   Seules les marques de cette liste sont demandées : un nom tapé librement (« Loyer Mme Dupont ») ne quitte jamais le téléphone.
   L'icône vient du service d'icônes de Google, qui voit la marque demandée et l'adresse IP. Interrupteur : Réglages, Cartes de l'Accueil, Dans Budget. */
/* Une ligne = « mots reconnus (sans accents) > @dessin ou site > réglage ». Du plus précis au plus général.
   Réglage, pour que l'icône remplisse toute la pastille : o = icône ronde, r = icône aux coins arrondis, g = signe seul (centré sur blanc), ou un zoom chiffré. */
var BRL=(`youtube|yt premium>@youtube
apple music>@applemusic
apple tv>@appletv
icloud>@icloud
apple arcade>@applearcade
apple|apple ?care>@apple
google one|google drive>@googledrive
google play>@googleplay
google home|nest aware>@googlehome
gemini>@googlegemini
google>@google
amazon music>music.amazon.fr
audible>@audible
amazon|prime video|kindle>amazon.fr>r
netflix>@netflix
disney>disneyplus.com
canal ?\\+|canal plus|canal|mycanal>canalplus.com
paramount>@paramountplus
hbo|hbo max>@hbomax
crunchyroll>@crunchyroll
\\badn\\b>animationdigitalnetwork.com>g
molotov>molotov.tv>r
\\bocs\\b>ocs.fr>r
france ?tv|france ?televisions>francetelevisions.fr>o
twitch>@twitch
mubi>@mubi
dazn>@dazn
bein>beinsports.com>r
rmc sport|\\brmc\\b>www.rmcsport.tv>r
\\bplex\\b>@plex
letterboxd>@letterboxd
spotify>@spotify
deezer>@deezer
qobuz>qobuz.com>r
tidal>@tidal
soundcloud>@soundcloud
\\bsuno\\b>suno.com>o
playstation|\\bps ?(?:plus|\\+|4|5)|\\bpsn\\b>@playstation
xbox|game ?pass>xbox.com>.84
nintendo|switch online>nintendo.com
steam>@steam
ea play|ea sports|electronic arts>@ea
ubisoft>@ubisoft
roblox>@roblox
epic games|fortnite>@epicgames
battle ?net|blizzard|world of warcraft>@battledotnet
riot games|league of legends|valorant>@riotgames
geforce>@nvidia
shadow>shadow.tech
chess\\.?com|\\bchess\\b>@chessdotcom
discord>@discord
instagram|\\binsta\\b>@instagram
facebook>@facebook
\\bmeta\\b>@meta
threads>@threads
twitter|x premium>@x
snapchat|snap ?\\+>@snapchat
tik ?tok>@tiktok
whatsapp>@whatsapp
telegram>@telegram
reddit>@reddit
pinterest>@pinterest
be ?real>@bereal
patreon>@patreon
substack>@substack
ko.?fi>@kofi
free ?now>free-now.com>r
sosh>sosh.fr
free mobile>mobile.free.fr
freebox|free>free.fr
red by|red sfr>red-by-sfr.fr>r
b ?& ?you|bouygues|bbox>bouyguestelecom.fr
\\bsfr\\b>sfr.fr
orange bleue>lorangebleue.fr>g
orange|livebox>@orange
la poste mobile>lapostemobile.fr>r
la poste>laposte.fr>r
nrj mobile>nrjmobile.fr>.94
lebara>lebara.fr
lyca>lycamobile.fr>g
syma>symamobile.com
coriolis>coriolis.com
youprice>youprice.fr>r
telecoop>telecoop.fr>1.5
starlink>starlink.com>o
\\bedf\\b>particulier.edf.fr
engie>engie.fr>g
total ?energies?>totalenergies.fr
octopus>octopusenergy.fr>.86
ekwateur>ekwateur.fr>o
ilek>ilek.fr>r
vattenfall>vattenfall.fr>o
\\beni\\b|plenitude>eniplenitude.fr>g
mint energie>mint-energie.com>g
ohm energie>ohm-energie.com>g
enercoop>enercoop.fr>g
\\bgrdf\\b>grdf.fr>g
enedis>enedis.fr
veolia>eau.veolia.fr>o
suez>suez.fr>g
eau de paris>eaudeparis.fr
maif>maif.fr
macif>macif.fr>r
maaf>maaf.fr
\\bgmf\\b>gmf.fr
\\bmma\\b>mma.fr
\\baxa\\b>axa.fr
allianz>allianz.fr>.86
groupama>groupama.fr
generali>generali.fr
luko>luko.eu>r
lemonade>lemonade.com>r
leocare>leocare.eu>r
direct assurance>direct-assurance.fr
olivier assurance>lolivier.fr
\\bamv\\b>amv.fr
april>april.fr
\\balan\\b>alan.com>g
mgen>mgen.fr
harmonie mutuelle>harmonie-mutuelle.fr>g
malakoff>malakoffhumanis.com>g
apivia>www.apivia.fr
swiss ?life>swisslife.fr
ornikar>ornikar.com>r
lovys>lovys.com
acheel>acheel.com>g
sante ?vet>santevet.com
navigo|ile de france mobilites>@iledefrancemobilites
\\bratp\\b>ratp.fr>r
ouigo>ouigo.com
eurostar>eurostar.com>r
sncf|carte avantage|tgv ?max|max jeune|max senior>@sncf
velib>www.velib-metropole.fr>o
\\btcl\\b>tcl.fr>r
\\brtm\\b>rtm.fr>r
tisseo>tisseo.fr>o
\\blime\\b>li.me>.9
\\bdott\\b>ridedott.com
\\bbolt\\b>bolt.eu>r
heetch>heetch.com>g
flixbus>flixbus.fr>r
uber eats>@ubereats
uber>@uber
blablacar>blablacar.fr>r
bip ?.?go>bipandgo.com>r
ulys>ulys.com>o
getaround>getaround.com>1.14
indigo>@indigo
zenpark>zenpark.com>.84
chargemap>chargemap.com>r
izivia>izivia.com>g
\\bhertz\\b>hertz.fr
norauto>norauto.fr
tesla>@tesla
renault>@renault
citroen>@citroen
volkswagen>@volkswagen
toyota>@toyota
\\bbmw\\b>@bmw
\\baudi\\b>@audi
dacia>@dacia
mercedes>mercedes-benz.fr
\\bshell\\b>@shell
air france>@airfrance
ryanair>@ryanair
booking>@bookingdotcom
tripadvisor>@tripadvisor
expedia>@expedia
airbnb>@airbnb
basic ?.?fit>basic-fit.com
fitness ?park>fitnesspark.fr>r
keep ?cool>keepcool.fr
on ?air>onair-fitness.fr>g
neoness>neoness.fr
magic ?form>magicform.fr
gymlib>gymlib.com
episod>episod.com>g
strava>@strava
decathlon>decathlon.fr
peloton>@peloton
komoot>@komoot
all ?trails>@alltrails
fitbit>@fitbit
garmin>@garmin
headspace>@headspace
\\bcalm\\b>calm.com>r
credit agricole>credit-agricole.fr>r
credit mutuel>creditmutuel.fr>1.16
\\bcic\\b>cic.fr>.92
societe generale>sg.fr
\\blcl\\b>lcl.fr
caisse d.?epargne>www.caisse-epargne.fr
banque postale>labanquepostale.fr
bourso>boursobank.com>g
revolut>@revolut
\\bn26\\b>@n26
\\bwise\\b>@wise
fortuneo>fortuneo.fr
hello bank>hellobank.fr>r
monabanq>monabanq.com>r
trade republic>traderepublic.com>r
qonto>qonto.com>r
\\bshine\\b>shine.fr>r
bunq>bunq.com
yomoni>yomoni.fr>r
younited>younited-credit.com>g
lydia|sumeria>@lydia
cofidis>cofidis.fr>g
sofinco>sofinco.fr>r
\\bfloa\\b>floabank.fr>g
klarna>@klarna
\\balma\\b>almapay.com>g
paypal>@paypal
\\boney\\b>oney.fr
impots?|taxe fonciere|taxe d.habitation>impots.gouv.fr
urssaf>urssaf.fr
\\bameli\\b>ameli.fr
doctolib>doctolib.fr
action logement>actionlogement.fr>g
nexity>nexity.fr>o
\\borpi\\b>orpi.com>o
century ?21>century21.fr>g
seloger>seloger.com>g
claude|anthropic>@claude
chatgpt|openai>chatgpt.com>r
mistral|le chat>mistral.ai>g
perplexity>@perplexity
midjourney>midjourney.com
runway>runwayml.com
eleven ?labs>elevenlabs.io
lovable>lovable.dev
cursor>@cursor
deepl>@deepl
grammarly>@grammarly
outlook>outlook.com
copilot|office 365|microsoft|onedrive>microsoft.com>.8
adobe|photoshop|lightroom|creative cloud>adobe.com>r
canva>canva.com>r
figma>@figma
framer>@framer
notion>@notion
todoist>@todoist
evernote>@evernote
trello>@trello
asana>@asana
dropbox>@dropbox
github>@github
gitlab>@gitlab
vercel>@vercel
webflow>@webflow
wordpress>@wordpress
squarespace>@squarespace
hostinger>@hostinger
godaddy>@godaddy
cloudflare>@cloudflare
infomaniak>@infomaniak
gandi>@gandi
linkedin>linkedin.com>1.06
zoom>@zoom
slack>slack.com>g
brevo>brevo.com>o
wix>@wix
shopify>@shopify
\\bovh>@ovh
ionos>@ionos
nord ?vpn>@nordvpn
express ?vpn>@expressvpn
surfshark>@surfshark
proton ?vpn>@protonvpn
proton>@proton
1password>@1password
dashlane>@dashlane
bitwarden>@bitwarden
norton>@norton
mcafee>@mcafee
avast>@avast
bitdefender>@bitdefender
malwarebytes>@malwarebytes
philips hue>@philipshue
duolingo>@duolingo
babbel>babbel.com>1.34
coursera>@coursera
udemy>@udemy
skillshare>@skillshare
openclassrooms>openclassrooms.com
masterclass>masterclass.com
scribd>scribd.com>r
kobo>kobo.com
wattpad>@wattpad
webtoon>@webtoon
cafeyn>cafeyn.co>r
le monde>lemonde.fr
figaro>lefigaro.fr
mediapart>mediapart.fr
liberation>liberation.fr
les echos>lesechos.fr
l.?equipe>@lequipe
courrier international>courrierinternational.com
hello ?fresh>@hellofresh
quitoque>quitoque.fr
seazon>seazon.fr>r
\\bjow\\b>jow.fr
too good to go>toogoodtogo.com>r
yuka>yuka.io>g
deliveroo>@deliveroo
just eat>@justeat
mc ?do(?:nald.?s?)?>@mcdonalds
\\bkfc\\b>@kfc
carrefour>@carrefour
leclerc>e-leclerc.com
intermarche>intermarche.com
super u|hyper u|courses u>superu.fr>o
franprix>franprix.fr
picard>picard.fr
\\baldi\\b>aldi.fr
auchan>@auchan
monoprix>@monoprix
\\blidl\\b>@lidl
\\bfnac\\b>@fnac
darty>@darty
boulanger>@boulanger
cdiscount>cdiscount.com
back ?market>backmarket.fr
leboncoin|le bon coin>leboncoin.fr>r
\\bikea\\b>@ikea
leroy merlin>@leroymerlin
castorama>castorama.fr
maisons du monde>maisonsdumonde.com
cultura>cultura.com
micromania>micromania.fr
vinted>@vinted
\\btemu\\b>temu.com>r
shein>shein.com
\\bh ?& ?m\\b>hm.com>g
\\bzara\\b>@zara
\\bnike\\b>@nike
adidas>@adidas
uniqlo>@uniqlo
\\bebay\\b>@ebay
etsy>@etsy
sephora>sephora.fr
blissim>blissim.fr
\\bugc\\b>ugc.fr>.9
pathe>pathe.fr>r
\\bmax\\b>@hbomax
tinder>@tinder
bumble>bumble.com>r
hinge>hinge.co>g
happn>happn.com>r
grindr>grindr.com>g
japhy>japhy.fr>o
\\bspa\\b>la-spa.fr>.86
restos du coeur>restosducoeur.org>.9
\\bwwf\\b>wwf.fr>.86
greenpeace>greenpeace.fr>o
secours populaire>secourspopulaire.fr>o
telethon>afm-telethon.fr>g
ligue contre le cancer>ligue-cancer.net>.86
unicef>unicef.fr>.86
croix.?rouge>croix-rouge.fr>g`).split("\n").map(function(l){var p=l.split(">");return[new RegExp("(?:^|[^a-z0-9])(?:"+p[0]+")(?![a-z0-9])"),p[1],{o:1.19,r:1.07,g:.8}[p[2]]||+p[2]||1]});
/* État par marque, propre au téléphone : 1 = icône trouvée, 0 = rien d'utilisable (nouvel essai après 30 jours) */
var BRK="budget-icones",BRS={},BRQ={};
try{BRS=JSON.parse(localStorage.getItem(BRK))||{}}catch(e){}
function brSave(){try{localStorage.setItem(BRK,JSON.stringify(BRS))}catch(e){}}
function brOn(){return SET().brl!==false}
function brOf(i){var n=lgNorm(i.name);for(var j=0;j<BRL.length;j++)if(BRL[j][0].test(n))return BRL[j][1];return null}
function brUrl(d){return "https://www.google.com/s2/favicons?domain="+encodeURIComponent(d)+"&sz=128"}
/* Zoom > 1 : l'icône déborde de la pastille ; < 1 : marge blanche autour du signe */
function brZ(d){for(var j=0;j<BRL.length;j++)if(BRL[j][1]===d){var z=BRL[j][2];return z>1?' style="transform:scale('+z+')"':z<1?' style="padding:'+((1-z)*50).toFixed(1)+'%"':""}return""}
function brImg(d,a){return '<img src="'+brUrl(d)+'"'+brZ(d)+' alt="" decoding="async" draggable="false" referrerpolicy="no-referrer"'+(a||"")+' onerror="this.remove()">'}
/* À poser dans la pastille : l'icône si on la connaît, sinon rien, et on la cherche en silence */
/* Dessin rangé dans l'app : toujours là, même hors ligne et sans Google */
function brLoc(i){var d=brOf(i);return d&&d[0]==="@"?BRI[d.slice(1)]||null:null}
function brH(i){if(!brOn())return{d:null,h:""};var d=brOf(i),s=d&&BRS[d];if(!d||d[0]==="@")return{d:null,h:""};
 if(s&&s[0]===1)return{d:d,h:brImg(d)};
 if(!s||Date.now()-s[1]>2592e6)brGet(d);return{d:d,h:""}}
function brGet(d){if(BRQ[d]||navigator.onLine===false)return;BRQ[d]=1;var m=new Image();m.referrerPolicy="no-referrer";
 /* Sans icône, le service renvoie un petit globe de 16 px : on garde alors le logo maison */
 m.onload=function(){var ok=m.naturalWidth>=32;BRS[d]=[ok?1:0,Date.now()];brSave();if(!ok||!brOn())return;
  document.querySelectorAll('.lg[data-br="'+d+'"]').forEach(function(e){if(!e.querySelector("img")&&!e.classList.contains("im"))e.insertAdjacentHTML("beforeend",brImg(d,' class="in"'))})};
 m.onerror=function(){setTimeout(function(){delete BRQ[d]},6e4)};m.src=brUrl(d)}
function tgBr(){var s=SET();s.brl=brOn()?false:undefined;if(s.brl===false){BRS={};BRQ={};try{localStorage.removeItem(BRK);if(window.caches)caches.delete("berinserg-icones")}catch(e){}}else delete s.brl;save();render()}
