/* MonBudget — Bilan : mois écoulé, habitudes, tuiles */
function catSp(m){var c={};(m.items||[]).forEach(function(i){if(i.type!=="income"&&i.amount>0){var k=i.cat||"Autre";c[k]=(c[k]||0)+est(i)}});var b=(m.buys||[]).reduce(function(a,x){return a+x.amount},0);if(b>0)c.Shopping=(c.Shopping||0)+b;return c}
function pkey(k){var a=k.split("-"),d=new Date(+a[0],+a[1]-2,1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")}
function moisCard(t){var pk=pkey(S.cur),m=S.m&&S.m[pk];if(!m||S.cur!==mk(new Date()))return"";var r=mleft(m,pk);if(!(r.inc>0))return"";var q=0;(m.items||[]).forEach(function(i){if(i.type==="var")q+=est(i)});q+=(m.buys||[]).reduce(function(a,x){return a+x.amount},0);
 var v=r.left>=0?'Mois tenu : il te restait <b>'+eur(r.left)+'</b> à la fin.':'Mois dépassé de <b>'+eur(-r.left)+'</b>. Pense à alléger tes dépenses ce mois-ci.',cap=planData(t).cap;
 return '<div class="card"><h2>Bilan de '+esc(mfull(pk))+'</h2><div class="row"><span class="n">Reste libre</span><b class="'+(r.left<0?"bad":"")+'">'+eur(r.left)+'</b></div><div class="row"><span class="n">Mis de côté</span><b>'+eur(r.pr)+'</b></div><div class="row"><span class="n">Dépenses du quotidien</span><b>'+eur(q)+'</b></div><div class="advice'+(r.left<0?' neg':'')+'">'+v+(cap>0?' Ce mois-ci, tu peux mettre de côté jusqu’à <b>'+eur(cap)+'</b>.':'')+'</div></div>'}
function habitsCard(){var cu=catSp({items:S.items,buys:S.buys}),pm=S.m&&S.m[pkey(S.cur)],pv=pm?catSp(pm):null,L=[],tot=0,top=null;
 Object.keys(cu).forEach(function(c){tot+=cu[c];if(!top||cu[c]>cu[top])top=c});
 if(pv&&S.cur===mk(new Date())){Object.keys(cu).forEach(function(c){var a=cu[c],b=pv[c]||0,d=a-b;if(b>0&&d>=20&&a>b*1.25)L.push({k:d,t:esc(c)+' : <b>+'+Math.round(d/b*100)+' %</b> par rapport à '+esc(mfull(pkey(S.cur)).split(" ")[0])+' ('+'+'+eur(d)+')'});else if(b>0&&-d>=20&&a<b*.75)L.push({k:-d/2,t:esc(c)+' : <b>− '+Math.round(-d/b*100)+' %</b> par rapport à '+esc(mfull(pkey(S.cur)).split(" ")[0])+' (− '+eur(-d)+')'})});L.sort(function(a,b){return b.k-a.k});L=L.slice(0,2)}
 var o=L.map(function(x){return x.t});
 if(top&&tot>0)o.push('Ton plus gros poste : <b>'+esc(top)+'</b> ('+Math.round(cu[top]/tot*100)+' % de tes dépenses)');
 var ab=0,na=0;S.items.forEach(function(i){if((i.type==="sub"||(i.type==="fixed"&&i.cat==="Abonnements"))&&i.amount>0){ab+=est(i);na++}});if(na)o.push(na>1?'Tes '+na+' abonnements coûtent <b>'+eur(ab*12)+'</b> par an':'Ton abonnement coûte <b>'+eur(ab*12)+'</b> par an');
 if(!o.length)return"";return '<div class="card"><h2>Tes habitudes</h2>'+o.map(function(x){return '<div class="hab">'+x+'</div>'}).join("")+'</div>'}
function goPrev(k){go(k,1);tab(0)}
function prevCard(){snap();var now=mk(new Date());if(S.cur!==now)return"";var a=now.split("-"),L=[],i,k,m,r;
 for(i=0;i<12;i++){k=mk(new Date(+a[0],+a[1]-1+i,1));m=i===0?S.m[k]:ensure(k);if(!m)continue;r=mleft(m,k);L.push({k:k,left:r.left,end:endBal(m,k),i:i})}
 var h='<div class="card"><h2>Prévisions</h2><div class="mut" style="margin:4px 0 6px">Tes 12 prochains mois par trimestre, d’après tes revenus et tes charges fixes. Touche un trimestre pour voir ses mois.</div>';
 if(!S.items.some(function(x){return x.amount>0})){return h+'<div class="mut">Ajoute tes revenus et tes charges dans Budget : les trimestres apparaîtront ici.</div><button class="ebtn" onclick="goB(\'income\')">Ajouter mes revenus</button></div>'}
 var q,j,G,tl,lab,cap=function(x){return x.charAt(0).toUpperCase()+x.slice(1)};
 for(q=0;q<L.length;q+=3){G=L.slice(q,q+3);if(!G.length)continue;tl=0;G.forEach(function(x){tl+=x.left});tl=Math.round(tl*100)/100;
  lab=G.length>1?cap(mlabel(G[0].k))+' – '+cap(mlabel(G[G.length-1].k)):cap(mlabel(G[0].k));
  var id='q'+(q/3),op=FO[id]===undefined?q===0:FO[id];
  h+='<details class="qd"'+(op?' open':'')+' ontoggle="FO[\''+id+'\']=this.open"><summary><span class="n"><b>'+(q===0?'Ces 3 mois':'Trimestre '+(q/3+1))+'</b><br><span class="mut">'+lab+' · solde estimé : '+eur(G[G.length-1].end)+'</span></span><span style="text-align:right"><b class="'+(tl<0?'bad':q===0?'ok':'')+'">'+eur(tl)+'</b><br><span class="mut" style="font-size:12px;white-space:nowrap">reste libre</span></span><span class="vm"></span></summary>';
  G.forEach(function(x){h+='<button class="mrow" onclick="goPrev(\''+x.k+'\')"><span class="n"><b'+(x.i===0?'':' style="text-transform:capitalize"')+'>'+(x.i===0?'Ce mois-ci':esc(mfull(x.k)))+'</b><br><span class="mut">Solde estimé : '+eur(x.end)+'</span></span><span style="text-align:right"><b class="'+(x.left<0?'bad':'')+'">'+eur(x.left)+'</b></span>'+CHV+'</button>'});
  h+='</details>'}
 return h+'</div>'}
function bilan(t){
 var ks=Object.keys(S.m).sort().filter(function(k){return k<=mk(new Date())}),yr=S.cur.slice(0,4),rs=ks.map(function(k){var r=mleft(S.m[k]);r.k=k;return r}),ys=rs.filter(function(r){return r.k.slice(0,4)===yr&&r.inc>0});
 var h=tilesH(t)+sect("Prévisions et détails")+prevCard()+moisCard(t)+habitsCard()+'<div class="card"><h2>Bilan '+yr+'</h2>';
 if(ys.length){var tl=0,tp=0,te=0,tr=0,best=ys[0];ys.forEach(function(r){tl+=r.left;tp+=r.pr;te+=r.earn;tr+=r.remb;if(r.left>best.left)best=r});
  h+='<div class="row"><span class="n">Revenus moyens par mois</span><b>'+eur(te/ys.length)+'</b></div><div class="row"><span class="n">Remboursements reçus</span><b>'+eur(tr)+'</b></div><div class="row"><span class="n">Mis de côté (objectifs)</span><b>'+eur(tp)+'</b></div><div class="row"><span class="n">Reste libre cumulé</span><b>'+eur(tl)+'</b></div><div class="row"><span class="n">Moyenne par mois</span><b>'+eur(tl/ys.length)+'</b></div><div class="row"><span class="n">Meilleur mois</span><b>'+esc(mlabel(best.k))+' · '+eur(best.left)+'</b></div>'}else h+='<div class="mut">Les chiffres apparaîtront dès que tu auras saisi des revenus.</div>';
 h+='</div>'+rembTrack();
 var cs={},tot=0;S.items.forEach(function(i){if(i.type!=="income"&&i.amount>0){var c=i.cat||"Autre";cs[c]=(cs[c]||0)+est(i);tot+=est(i)}});var bs=(S.buys||[]).reduce(function(x,b){return x+b.amount},0);if(bs>0){cs.Shopping=(cs.Shopping||0)+bs;tot+=bs}
 var ck=Object.keys(cs).sort(function(a,b){return cs[b]-cs[a]});
 if(tot>0){if(ck.length>8){var rest=0;ck.slice(7).forEach(function(c){rest+=cs[c]});ck=ck.slice(0,7);cs["Autres"]=rest;ck.push("Autres")}
  var off=25,P=PAL(),svg='<svg viewBox="0 0 42 42" width="168" height="168" role="img" aria-label="Répartition des dépenses"><circle cx="21" cy="21" r="15.9155" fill="none" stroke="var(--bar)" stroke-width="6"/>',lg='';
  ck.forEach(function(c,j){var p=cs[c]/tot*100,col=c==="Autres"?P[8]:P[j%8],g=ck.length>1?Math.min(.8,p*.5):0;svg+='<circle cx="21" cy="21" r="15.9155" fill="none" stroke="'+col+'" stroke-width="6" stroke-dasharray="'+Math.max(0,p-g).toFixed(2)+' '+(100-p+g).toFixed(2)+'" stroke-dashoffset="'+(off).toFixed(2)+'"/>';off-=p;lg+='<div class="row"><span class="n"><span class="dsw" style="background:'+col+'"></span>'+esc(c)+'<br><span class="mut">'+eur(cs[c])+'</span></span><b>'+Math.round(p)+' %</b></div>'});
  svg+='<text x="21" y="20.2" text-anchor="middle" font-size="3" fill="var(--mut)">Total</text><text x="21" y="25" text-anchor="middle" font-size="4.2" font-weight="700" fill="var(--tx)">'+eur(tot)+'</text>';
  h+='<div class="card"><h2>Dépenses de '+esc(mfull(S.cur))+'</h2><div style="text-align:center;margin:10px 0">'+svg+'</svg></div>'+lg+'</div>'}
 var pts=rs.slice(-12);
 if(pts.length>1){var mx=1,mn=0;pts.forEach(function(r){mx=Math.max(mx,r.left);mn=Math.min(mn,r.left)});var W=300,H=90,xy=pts.map(function(r,j){return(j*W/(pts.length-1)).toFixed(1)+","+(H-(r.left-mn)/(mx-mn||1)*H).toFixed(1)}).join(" ");
  h+='<div class="card"><h2>Évolution du reste libre</h2><svg viewBox="-6 -6 312 102" width="100%" style="margin-top:10px"><polyline points="'+xy+'" fill="none" stroke="var(--pri)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="head"><span class="mut">'+mlabel(pts[0].k)+'</span><span class="mut">'+mlabel(pts[pts.length-1].k)+'</span></div></div>'}
 return h}
/* M2 : bilan du mois écoulé, ouvert depuis la cloche */
var bilOn=null;
function bilData(pk){var m=S.m&&S.m[pk];if(!m)return null;var r=mleft(m,pk);if(!(r.inc>0))return null;var q={},qt=0;(m.items||[]).forEach(function(i){if(i.type==="var"&&i.amount>0){var c=i.cat||"Autre";q[c]=(q[c]||0)+est(i);qt+=est(i)}});var b=(m.buys||[]).reduce(function(a,x){return a+x.amount},0);if(b>0){q.Shopping=(q.Shopping||0)+b;qt+=b}
 var top=null;Object.keys(q).forEach(function(c){if(!top||q[c]>q[top])top=c});var p2=S.m[pkey(pk)],r2=p2?mleft(p2,pkey(pk)):null;return{r:r,qt:qt,top:top,ta:top?q[top]:0,r2:r2&&r2.inc>0?r2:null}}
function bilGo(k){nfRead(k,2);save();nfOpen=false;bilOn=k.slice(4);render()}
function bilH(){if(!bilOn||tour>=0)return"";var D=bilData(bilOn);if(!D){bilOn=null;return""}var r=D.r,mo=mfull(bilOn).split(" ")[0],d2=D.r2?r.left-D.r2.left:null;
 return '<div class="sheet mid" onclick="if(event.target===this){bilOn=null;render()}"><div class="card tour remc nfc bil"><div class="nfh"><h2 style="margin:0">Ton bilan de '+esc(mo)+'</h2><button class="x" onclick="bilOn=null;render()" aria-label="Fermer">'+ic("x",18)+'</button></div>'+
 '<div class="bilh"><div class="mut">Reste libre à la fin du mois</div><div class="big '+(r.left>=0?"ok":"bad")+'">'+eur(r.left)+'</div><div class="mut">'+(r.left>=0?'Mois tenu, bravo.':'Mois dépassé : ce mois-ci, on rééquilibre.')+'</div></div>'+
 '<div class="row"><span class="n">Entrées</span><b>'+eur(r.inc)+'</b></div><div class="row"><span class="n">Dépenses du quotidien</span><b>'+eur(D.qt)+'</b></div><div class="row"><span class="n">Mis de côté pour tes objectifs</span><b>'+eur(r.pr)+'</b></div>'+(D.top?'<div class="row"><span class="n">Catégorie la plus dépensée<br><span class="mut">'+esc(D.top)+'</span></span><b>'+eur(D.ta)+'</b></div>':'')+
 (d2!==null?'<div class="advice'+(d2<0?' neg':'')+'">'+(Math.abs(d2)<1?'Autant qu’en '+esc(mfull(pkey(bilOn)).split(" ")[0])+'.':'<b>'+eur(Math.abs(d2))+'</b> '+(d2>0?'de plus':'de moins')+' qu’en '+esc(mfull(pkey(bilOn)).split(" ")[0])+' à la fin du mois.')+'</div>':'')+
 '<button class="nfs" onclick="bilOn=null;render()">Fermer</button></div></div>'}
/* M3 : l'onglet Bilan en tuiles, comme « Mon savoir » de Curio */
var TIC={avg:'<path d="M4 19h16"/><path d="M7 15v-4M12 15V7M17 15v-6"/>',day:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',goal:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'};
function tileH(k,c,v,l){return '<div class="card tile" style="--c:'+c+'"><span class="tic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+TIC[k]+'</svg></span>'+(v===""?'<div class="tv tv0">À venir</div>':'<div class="tv">'+v+'</div>')+'<div class="mut tl">'+l+'</div></div>'}
function tilesH(t){var now=mk(new Date()),past=Object.keys(S.m||{}).sort().filter(function(k){return k<now}).map(function(k){var r=mleft(S.m[k],k);r.k=k;return r}).filter(function(r){return r.inc>0});
 var avg=past.length?past.reduce(function(a,r){return a+r.left},0)/past.length:null,green=past.filter(function(r){return r.left>=0}).length;
 var cm=S.cur===now?{items:S.items,buys:S.buys}:(S.m[now]||{items:[],buys:[]}),q=0;(cm.items||[]).forEach(function(i){if(i.type==="var")q+=est(i)});q+=(cm.buys||[]).reduce(function(a,x){return a+x.amount},0);var pd=q/new Date().getDate();
 var pj=S.projects.filter(function(p){return p.target>0}),dn=pj.filter(function(p){return p.saved>=p.target}).length;
 return sect("En un coup d’œil")+'<div class="tiles">'+tileH("avg","#7b6cf6",avg===null?"":eur(avg),"Reste libre moyen par mois")+tileH("day","#3d86ff",eur(pd),"Dépensé par jour ce mois-ci")+tileH("goal","#ff8fbf",pj.length?dn+" / "+pj.length:"0","Objectifs atteints")+tileH("ok","#1fb5a3",past.length?green+" / "+past.length:"","Mois finis dans le vert")+'</div>'}
