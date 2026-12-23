/* MonBudget — Mois : passage d’un mois à l’autre, report */
function newMonth(){S.items=S.items.filter(function(i){if(i.type==="income"||i.type==="var")i.amount=0;if(i.type==="klarna"&&!kStep(i,1))return false;return true});S.buys=[];askNew=false;save();render()}
function step(d){var a=S.cur.split("-"),k=mk(new Date(+a[0],+a[1]-1+d,1));if(k>limK())return;go(k)}
function limK(){var n=new Date();return mk(new Date(n.getFullYear(),n.getMonth()+12,1))}
function sigOf(m){return JSON.stringify([m.items,m.shop,m.buys,m.caps])}
function carryOn(){return !(S.set&&S.set.carry===false)}
function ensure(k,go1){var now=mk(new Date()),pk=pkey(k),m=S.m[k];if(pk>now)ensure(pk);var src=S.m[pk];
 if(!src){var best=null;Object.keys(S.m).sort().forEach(function(x){if(x<k&&!S.m[x].proj)best=x});src=best?S.m[best]:null;pk=best}
 /* Le mois affiché est celui que la personne regarde : on ne le refait pas dans son dos */
 if(m&&m.proj&&k===S.cur&&!go1)return m;
 var old=m&&m.proj&&(m.sig!==sigOf(m)||m.start!==m.gs)?m:null;
 if(!src){if(old)return old;m=S.m[k]={items:[],shop:0,buys:[],start:0,caps:{},proj:1};m.sig=sigOf(m);m.gs=0;return m}
 var items=[],dd=mdiff(pk,k);
 src.items.forEach(function(i){var c=JSON.parse(JSON.stringify(i));c.o=i.o||i.id;c.id=uid();if(c.type==="income"){var kk=ik(c);if(kk==="pon"||(kk==="remb"&&c.st==="r"))return;if(kk==="remb"){items.push(c);return}}if(c.type==="var")c.amount=0;if(c.type==="klarna"&&!kStep(c,dd))return;items.push(c)});
 m={items:items,shop:src.shop||0,buys:[],start:carryOn()?endBal(src,pk):0,caps:Object.assign({},src.caps),proj:1};
 var mg=old?mergeM(old,m):null;m.sig=sigOf(m);m.gs=m.start;
 if(mg){m.items=mg.items;m.shop=mg.shop;m.caps=mg.caps;m.buys=old.buys||[];if(old.start!==old.gs)m.start=old.start}
 return S.m[k]=m}
/* Mois à venir déjà retouché : on repart du mois d’avant (g) et on garde seulement ce que la personne a changé (old, comparé à sa version d’origine, rangée dans sig) */
function mergeM(old,g){var B;try{B=JSON.parse(old.sig)}catch(e){}if(!Array.isArray(B)||!Array.isArray(B[0]))B=[[],0,[],{}];
 var js=JSON.stringify,nm=function(i){return i.type+"|"+i.name},mine=(old.items||[]).slice(),src=g.items.slice(),out=[],by={};
 /* Retrouve la même ligne : par identifiant, puis par origine, puis par nom */
 function take(l,b){var t=[function(x){return x.id===b.id},function(x){return x.o&&x.o===b.o},function(x){return nm(x)===nm(b)}];for(var j=0;j<3;j++)for(var n=0;n<l.length;n++)if(t[j](l[n]))return l.splice(n,1)[0];return null}
 function pick(b,m,s){var r=JSON.parse(js(s)),ks={};[b,m].forEach(function(x){Object.keys(x).forEach(function(f){ks[f]=1})});Object.keys(ks).forEach(function(f){if(f==="id"||f==="o"||js(b[f])===js(m[f]))return;if(m[f]===undefined)delete r[f];else r[f]=m[f]});return r}
 B[0].forEach(function(b){var m=take(mine,b),s=take(src,b);
  if(s&&m){s.id=m.id;by[s.id]=pick(b,m,s)}
  else if(s)by[s.id]=null;
  else if(m&&Object.keys(m).some(function(f){return f!=="id"&&f!=="o"&&js(b[f])!==js(m[f])}))out.push(m)});
 /* Ligne ajoutée des deux côtés sous le même nom : une seule, avec les chiffres saisis dans ce mois-là */
 mine.forEach(function(m){var s=take(src,m);if(s){s.id=m.id;by[s.id]=m}else out.push(m)});
 var caps=Object.assign({},g.caps),b=B[3]||{},c=old.caps||{};Object.keys(Object.assign({},b,c)).forEach(function(f){if(b[f]!==c[f]){if(c[f]===undefined)delete caps[f];else caps[f]=c[f]}});
 return{items:g.items.map(function(i){return by[i.id]===undefined?JSON.parse(js(i)):by[i.id]}).filter(Boolean).concat(out),shop:(old.shop||0)!==(B[1]||0)?old.shop:g.shop,caps:caps}}
function go(k,nr){
 var now=mk(new Date());
 if(k>limK())return;
 snap();
 if(k>now){var f=ensure(k,1);S.cur=k;S.items=f.items;S.shop=f.shop;S.buys=f.buys;S.start=f.start;S.caps=f.caps||{};anim=true;QT=true;save();QT=false;if(!nr)render();return}
 if(S.m[k]&&S.m[k].proj)ensure(k,1);
 var m0=S.m[k];if(m0&&m0.proj){if(m0.sig===sigOf(m0)&&m0.start===m0.gs){delete S.m[k]}else{if(m0.start===m0.gs&&carryOn()){var ppk=pkey(k),ps=S.m[ppk];if(ps)m0.start=endBal(ps,ppk)}delete m0.proj;delete m0.sig;delete m0.gs}}
 var m=S.m[k];
 if(!m){var prev=null;Object.keys(S.m).sort().forEach(function(x){if(x<k)prev=x});
  if(!prev)m=S.m[k]={items:[],shop:0,buys:[],start:0,caps:{}};
  else{var src=S.m[prev],d=mdiff(prev,k),items=[];
   src.items.forEach(function(i){var c=JSON.parse(JSON.stringify(i));c.o=i.o||i.id;c.id=uid();if(c.type==="income"){var kk=ik(c);if(kk==="pon"||(kk==="remb"&&c.st==="r"))return;if(kk==="remb"){items.push(c);return}}if(c.type==="income"||c.type==="var")c.amount=0;if(c.type==="klarna"&&!kStep(c,d))return;items.push(c)});
   m=S.m[k]={items:items,shop:src.shop||0,buys:[],start:(S.set&&S.set.carry===false)?0:endBal(src,prev),caps:Object.assign({},src.caps)}}}
 S.cur=k;S.items=m.items;S.shop=m.shop;S.buys=m.buys;S.start=m.start;S.caps=m.caps||{};anim=true;QT=true;save();QT=false;if(!nr)render()}
function dedupePh(){var seen={},nz={},ch=false;S.items.forEach(function(i){if(i.amount>0)nz[i.type+"|"+i.name]=1});var out=S.items.filter(function(i){if(i.amount>0||i.day>0||(i.freq&&i.freq!=="m")||(i.kind&&i.kind!=="reg"))return true;var k=i.type+"|"+i.name;if(nz[k]||seen[k]){ch=true;return false}seen[k]=1;return true});if(ch){S.items=out;save()}return ch}
