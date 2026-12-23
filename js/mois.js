/* MonBudget — Mois : passage d’un mois à l’autre, report */
function newMonth(){S.items=S.items.filter(function(i){if(i.type==="income"||i.type==="var")i.amount=0;if(i.type==="klarna"&&!kStep(i,1))return false;return true});S.buys=[];askNew=false;save();render()}
function step(d){var a=S.cur.split("-"),k=mk(new Date(+a[0],+a[1]-1+d,1));if(k>limK())return;go(k)}
function limK(){var n=new Date();return mk(new Date(n.getFullYear(),n.getMonth()+12,1))}
function sigOf(m){return JSON.stringify([m.items,m.shop,m.buys,m.caps])}
function carryOn(){return !(S.set&&S.set.carry===false)}
function ensure(k){var now=mk(new Date()),pk=pkey(k),m=S.m[k];if(pk>now)ensure(pk);var src=S.m[pk];
 if(!src){var best=null;Object.keys(S.m).sort().forEach(function(x){if(x<k&&!S.m[x].proj)best=x});src=best?S.m[best]:null;pk=best}
 if(m&&m.proj){if(m.sig!==sigOf(m)||m.start!==m.gs){if(m.start===m.gs&&src&&carryOn())m.start=m.gs=endBal(src,pk);return m}}
 if(!src){m=S.m[k]={items:[],shop:0,buys:[],start:0,caps:{},proj:1};m.sig=sigOf(m);m.gs=0;return m}
 var items=[],dd=mdiff(pk,k);
 src.items.forEach(function(i){var c=JSON.parse(JSON.stringify(i));c.id=uid();if(c.type==="income"){var kk=ik(c);if(kk==="pon"||(kk==="remb"&&c.st==="r"))return;if(kk==="remb"){items.push(c);return}}if(c.type==="var")c.amount=0;if(c.type==="klarna"&&!kStep(c,dd))return;items.push(c)});
 m=S.m[k]={items:items,shop:src.shop||0,buys:[],start:carryOn()?endBal(src,pk):0,caps:Object.assign({},src.caps),proj:1};m.sig=sigOf(m);m.gs=m.start;return m}
function go(k,nr){
 var now=mk(new Date());
 if(k>limK())return;
 snap();
 if(k>now){var f=ensure(k);S.cur=k;S.items=f.items;S.shop=f.shop;S.buys=f.buys;S.start=f.start;S.caps=f.caps||{};anim=true;QT=true;save();QT=false;if(!nr)render();return}
 var m0=S.m[k];if(m0&&m0.proj){if(m0.sig===sigOf(m0)&&m0.start===m0.gs){delete S.m[k]}else{if(m0.start===m0.gs&&carryOn()){var ppk=pkey(k),ps=S.m[ppk];if(ps)m0.start=endBal(ps,ppk)}delete m0.proj;delete m0.sig;delete m0.gs}}
 var m=S.m[k];
 if(!m){var prev=null;Object.keys(S.m).sort().forEach(function(x){if(x<k)prev=x});
  if(!prev)m=S.m[k]={items:[],shop:0,buys:[],start:0,caps:{}};
  else{var src=S.m[prev],d=mdiff(prev,k),items=[];
   src.items.forEach(function(i){var c=JSON.parse(JSON.stringify(i));c.id=uid();if(c.type==="income"){var kk=ik(c);if(kk==="pon"||(kk==="remb"&&c.st==="r"))return;if(kk==="remb"){items.push(c);return}}if(c.type==="income"||c.type==="var")c.amount=0;if(c.type==="klarna"&&!kStep(c,d))return;items.push(c)});
   m=S.m[k]={items:items,shop:src.shop||0,buys:[],start:(S.set&&S.set.carry===false)?0:endBal(src,prev),caps:Object.assign({},src.caps)}}}
 S.cur=k;S.items=m.items;S.shop=m.shop;S.buys=m.buys;S.start=m.start;S.caps=m.caps||{};anim=true;QT=true;save();QT=false;if(!nr)render()}
function dedupePh(){var seen={},nz={},ch=false;S.items.forEach(function(i){if(i.amount>0)nz[i.type+"|"+i.name]=1});var out=S.items.filter(function(i){if(i.amount>0||i.day>0||(i.freq&&i.freq!=="m")||(i.kind&&i.kind!=="reg"))return true;var k=i.type+"|"+i.name;if(nz[k]||seen[k]){ch=true;return false}seen[k]=1;return true});if(ch){S.items=out;save()}return ch}
