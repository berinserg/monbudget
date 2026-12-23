/* MonBudget — Calendrier des charges fixes : vue par jour, envol des logos, feuille à tourner au doigt ou au bouton */
var calSel=0;
function calOn(){return SET().fxv==="cal"}
function planned(i){var f=i.freq||"m";return f==="d"||(f==="w"&&i.wd!=null)||(f==="y"&&i.mo>0&&i.day>0)||((f==="m"||f==="u")&&i.day>0)}
function calFx(items){return items.filter(function(i){return(i.type==="fixed"||i.type==="sub")&&i.amount>0})}
function calItems(k){if(k===S.cur)return S.items;snap();var m=k>mk(new Date())?ensure(k):S.m[k];return m?m.items:[]}
function calShift(k,d){var a=k.split("-");return mk(new Date(+a[0],+a[1]-1+d,1))}
/* Opérations du mois, triées par jour. Les charges quotidiennes restent hors de la grille : elles la rempliraient. */
function calEv(k){var r=[];calFx(calItems(k)).forEach(function(i){if(!planned(i)||i.freq==="d")return;occ(i,k).forEach(function(d){r.push({i:i,d:d})})});return r.sort(function(a,b){return a.d-b.d||b.i.amount-a.i.amount})}
function calNow(k){var n=new Date(),c=mk(n);return k===c?n.getDate():k<c?99:0}
function calLeft(k){var t=calNow(k),s=0;calFx(calItems(k)).forEach(function(i){if(planned(i))occ(i,k).forEach(function(d){if(d>t)s+=i.amount})});return Math.round(s*100)/100}
function calDate(k,d){var a=k.split("-");return new Date(+a[0],+a[1]-1,d)}
function calCap(k){var n=MON[+k.split("-")[1]-1];return k===mk(new Date())?"Reste à prélever en "+n:"À prélever en "+n}
/* Une feuille : la hauteur ne change jamais, les lignes se partagent la place (4 à 6 semaines) */
function calPage(k){var a=k.split("-"),n=dim(k),o=(calDate(k,1).getDay()+6)%7,rows=Math.ceil((n+o)/7),pn=new Date(+a[0],+a[1]-1,0).getDate(),t=calNow(k),now=mk(new Date()),by={},h="",d,j;
 calEv(k).forEach(function(x){(by[x.d]=by[x.d]||[]).push(x.i)});
 for(j=0;j<o;j++)h+='<span class="cd off">'+(pn-o+1+j)+'</span>';
 for(d=1;d<=n;d++){var l=by[d],c="cd"+(d<t?" past":d===t?" now":"");
  if(!l){h+='<span class="'+c+'"><i>'+d+'</i></span>';continue}
  h+='<button class="'+c+' ev'+(l[1]?' two':'')+(calSel===d&&k===S.cur?' sel':'')+'" onclick="calDay('+d+')" aria-label="'+d+' '+MON[+a[1]-1]+' : '+esc(l.map(function(i){return i.name}).join(", "))+'"><span class="cs">'+(l[1]?logo(l[1],'data-lg="'+l[1].id+'"'):'')+logo(l[0],'data-lg="'+l[0].id+'"')+'</span><b class="cb">'+d+'</b>'+(l.length>2?'<b class="cp">+'+(l.length-1)+'</b>':'')+'</button>'}
 return '<div class="ch"><b>'+MON[+a[1]-1].replace(/^./,function(c){return c.toUpperCase()})+' <span>'+a[0]+'</span></b><button onclick="calTurn(-1)" aria-label="Mois précédent"'+(k<=now?' disabled':'')+'>'+ic("left",20)+'</button><button onclick="calTurn(1)" aria-label="Mois suivant"'+(k>=limK()?' disabled':'')+'>'+ic("right",20)+'</button></div><div class="cw">'+["L","M","M","J","V","S","D"].map(function(x){return '<span>'+x+'</span>'}).join("")+'</div><div class="cg" style="grid-template-rows:repeat('+rows+',1fr)">'+h+'</div>'+(k<limK()?'<i class="cear" aria-hidden="true"></i><i class="cgr" aria-hidden="true"></i>':'')}
function calRow(x,k,sub){return '<button class="rfh" onclick="calEdit(\''+x.i.id+'\')">'+logo(x.i)+'<span class="rn"><b>'+esc(x.i.name)+'</b><span class="mut">'+sub+'</span></span><span class="ra">'+eur(x.i.amount)+'</span><span class="rc">'+ic("right",16)+'</span></button>'}
function calList(k){var t=calNow(k),ev=calEv(k),a=k.split("-"),m=MN[+a[1]-1],h="",l;
 if(calSel){l=ev.filter(function(x){return x.d===calSel});if(l.length){var s=l.reduce(function(q,x){return q+x.i.amount},0),dt=calDate(k,calSel).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
  return '<div class="cl-t"><b>'+dt.replace(/^./,function(c){return c.toUpperCase()})+'</b><button class="cl-x" onclick="calDay('+calSel+')">Tout voir</button></div>'+l.map(function(x){return '<div class="rf">'+calRow(x,k,x.d<=t?"Prélevé":"À prélever")+'</div>'}).join("")+(l.length>1?'<div class="cl-s"><span>Total du jour</span><b>'+eur(s)+'</b></div>':'')}}
 l=ev.filter(function(x){return x.d>t});var qd=calFx(calItems(k)).filter(function(i){return i.freq==="d"}),np=calFx(calItems(k)).filter(function(i){return !planned(i)}).length;
 h='<div class="cl-t"><b>À venir</b></div>'+(l.length?(calAll||l.length<7?l:l.slice(0,5)).map(function(x){return '<div class="rf">'+calRow(x,k,WD[calDate(k,x.d).getDay()].slice(0,3)+". "+x.d+" "+m)+'</div>'}).join("")+(calAll||l.length<7?"":'<button class="calm" onclick="calMore()">Voir les '+(l.length-5)+' suivants</button>'):'<div class="mut" style="padding:8px 0">'+(ev.length?"Tout est prélevé pour ce mois-ci.":"Aucun prélèvement ce mois-ci.")+'</div>');
 qd.forEach(function(i){h+='<div class="rf">'+calRow({i:i},k,"Tous les jours")+'</div>'});
 if(np)h+='<button class="calw" onclick="calV(\'list\')">'+np+(np>1?' charges sans date':' charge sans date')+' : choisir le jour '+ic("right",16)+'</button>';
 return h}
function calBody(){return '<div class="ct"><div class="big" id="calt">'+eur(calLeft(S.cur))+'</div><div class="mut" id="calc">'+calCap(S.cur)+'</div></div><div class="cals" id="cals"><div class="calp" id="calp">'+calPage(S.cur)+'</div></div><div id="cale">'+calList(S.cur)+'</div>'}
/* Liste ↔ Calendrier : chaque logo s'envole de sa ligne vers son jour, et inversement */
function calV(v){if((v==="cal")===calOn())return;var fr={},q=document.querySelectorAll("#sec-fixed [data-lg]"),i,H=innerHeight;
 for(i=0;i<q.length;i++){var k=q[i].getAttribute("data-lg");if(!fr[k])fr[k]=q[i].getBoundingClientRect()}
 calSel=0;ex=null;SET().fxv=v;seeding=true;save();seeding=false;cloudSoonSafe();render();
 var sec=document.getElementById("sec-fixed");if(!sec||calm()||!sec.animate)return;
 sec.querySelectorAll("[data-fx]").forEach(function(e){e.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:320,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"})});
 var n=0,done={};q=sec.querySelectorAll("[data-lg]");
 for(i=0;i<q.length;i++){var e=q[i],id=e.getAttribute("data-lg"),b=e.getBoundingClientRect(),a=fr[id];
  if(!a||done[id]||b.width===0||(a.bottom<0||a.top>H)&&(b.bottom<0||b.top>H)){if(a)e.animate([{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,delay:260,easing:"ease-out",fill:"backwards"});continue}
  done[id]=1;var dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2,s=a.width/b.width,up=-Math.min(44,12+Math.abs(dx)*.14);
  var cell=e.closest(".cd");if(cell){cell.classList.add("fly");(function(c){setTimeout(function(){c.classList.remove("fly")},900)})(cell)}
  e.animate([{transform:"translate("+dx+"px,"+dy+"px) scale("+s+")",easing:"cubic-bezier(.45,0,.7,.6)"},{transform:"translate("+dx*.45+"px,"+(dy*.45+up)+"px) scale("+(1+s)/2*1.06+")",offset:.5,easing:"cubic-bezier(.2,.5,.25,1)"},{transform:"none"}],{duration:560,delay:Math.min(n++*22,240),fill:"backwards"})}}
function cloudSoonSafe(){try{cloudPush()}catch(e){}}
/* Changer de mois sans le message « Enregistré » : rien n’a été modifié */
function calGoM(k){var s=seeding;calAll=0;seeding=true;go(k,1);seeding=s;anim=false}
var calAll=0;
function calMore(){calAll=1;var l=document.getElementById("cale");if(l)l.innerHTML=calList(S.cur)}
function calPaint(){var p=document.getElementById("calp"),l=document.getElementById("cale");if(p)p.innerHTML=calPage(S.cur);if(l)l.innerHTML=calList(S.cur)}
function calDay(d){if(CT||calMv)return;var l=document.getElementById("cale");calSel=calSel===d?0:d;
 document.querySelectorAll("#calp .cd.ev").forEach(function(b){b.classList.toggle("sel",calSel>0&&b.getAttribute("onclick")==="calDay("+calSel+")")});
 if(!l)return;l.innerHTML=calList(S.cur);if(!calm()&&l.animate)l.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:240,easing:"cubic-bezier(.2,.8,.2,1)"})}
function calEdit(id){calV("list");ex=id;render();setTimeout(function(){var e=document.querySelector('#sec-fixed [data-lg="'+id+'"]');if(e)e.scrollIntoView({block:"center",behavior:calm()?"auto":"smooth"})},60)}

/* ---- Feuille souple ----
   La feuille du dessus est découpée en bandes horizontales articulées, accrochées en haut comme un calendrier mural.
   p = 0 : feuille posée ; p = 1 : feuille tournée. Le bas de la feuille suit le doigt, on peut la tenir, revenir, la lâcher. */
var CT=null,calMv=0,CN=20,CY=null;
function calAng(s,p){var q=p*1.75-(1-s)*.75;q=q<0?0:q>1?1:q;return q*q*(3-2*q)*158}
function calY(H,p){var y=0,z=0,h=H/CN;for(var j=0;j<CN;j++){var a=calAng((j+1)/CN,p)*Math.PI/180;y+=h*Math.cos(a);z+=h*Math.sin(a)}return y*1500/(1500-z)}
function calInv(H,y){if(!CY||CY.H!==H){CY={H:H,t:[]};for(var j=0;j<=100;j++)CY.t.push(calY(H,j/100))}var t=CY.t;if(y>=t[0])return 0;for(var i=1;i<=100;i++)if(t[i]<=y)return(i-1+(t[i-1]-y)/(t[i-1]-t[i]))/100;return 1}
function calBegin(d){var k0=d>0?S.cur:calShift(S.cur,-1),k1=d>0?calShift(S.cur,1):S.cur,w=document.getElementById("cals"),pg=document.getElementById("calp");if(!w||!pg)return null;
 var H=w.clientHeight,h=H/CN,ht=calPage(k0),lf=document.createElement("div"),par=lf,B=[];lf.className="calf";lf.setAttribute("aria-hidden","true");
 for(var j=0;j<CN;j++){var b=document.createElement("div");b.className="cb-s";b.style.cssText="top:"+(j?h:0)+"px;height:"+h+"px";
  b.innerHTML='<div class="cf"><div class="calp" style="top:'+(-j*h)+'px;height:'+H+'px">'+ht+'</div><u></u></div><div class="ck'+(j===CN-1?" z":j?"":" a")+'"></div>';par.appendChild(b);B.push({e:b,s:b.querySelector("u"),k:b.lastChild});par=b}
 var sh=document.createElement("div");sh.className="calsh";sh.innerHTML="<i></i>";pg.innerHTML=calPage(k1);w.appendChild(sh);w.appendChild(lf);
 return CT={k0:k0,k1:k1,d:d,p:d>0?0:1,v:0,H:H,f:lf,B:B,sh:sh,w:w,rz:0}}
function calSh(a){var r=a*Math.PI/180;return "rgba(20,18,51,"+(a<90?.15*Math.sin(r):.04+.11*Math.sin(r)).toFixed(3)+")"}
function calDraw(){var c=CT,pr=0,sm=calAng(0,c.p);for(var j=0;j<CN;j++){var a=calAng((j+1)/CN,c.p);c.B[j].e.style.transform="rotateX("+(a-pr).toFixed(2)+"deg)";pr=a;
  var n=calAng((j+2)/CN,c.p),m=(a+n)/2;c.B[j].s.style.background="linear-gradient("+calSh(sm)+","+calSh(m)+")";c.B[j].k.style.backgroundImage="linear-gradient("+calSh(m)+","+calSh(sm)+")";sm=m}
 c.f.style.opacity=c.p>.6?Math.max(0,(.94-c.p)/.34).toFixed(3):1;c.f.style.transform="rotate("+(c.rz*Math.sin(Math.PI*Math.min(1,c.p*1.2))).toFixed(2)+"deg)";
 var y=Math.max(0,calY(c.H,c.p));c.sh.style.opacity=c.p>=1?0:Math.min(1,c.p*6)*(1-c.p*.75);c.sh.firstChild.style.transform="translateY("+(y-c.H).toFixed(1)+"px)"}
/* Lâcher : ressort amorti qui garde l'élan du doigt */
function calGo(to,soft){var c=CT,l=0;cancelAnimationFrame(c.r);c.to=to;c.hold=0;
 if(to===1!==(S.cur===c.k1))calHead(to?c.k1:c.k0);
 if(soft){var t0=0,p0=c.p,D=760*Math.max(.45,Math.abs(to-p0));c.r=requestAnimationFrame(function f(t){if(CT!==c)return;t0=t0||t;var x=Math.min(1,(t-t0)/D),e=x*x*(3-2*x);c.v=(to-p0)*6*x*(1-x)/D*1000;c.p=p0+(to-p0)*e;calDraw();if(x<1)c.r=requestAnimationFrame(f);else calEnd()});return}
 c.r=requestAnimationFrame(function f(t){if(CT!==c)return;var dt=l?Math.min(.032,(t-l)/1000):.016;l=t;for(var n=0;n<4;n++){c.v+=((to-c.p)*95-c.v*17)*dt/4;c.p+=c.v*dt/4}
  if(c.p>1||c.p<0){c.p=c.p>1?1:0;if(to===c.p)return calDraw(),calEnd();c.v=0}
  calDraw();if(Math.abs(to-c.p)<.004&&Math.abs(c.v)<.05)calEnd();else c.r=requestAnimationFrame(f)})}
/* Montant et légende : changent dès que la feuille part, sans attendre la fin */
function calHead(k){var t=document.getElementById("calt"),c=document.getElementById("calc");if(!t||t._k===k)return;var a=t._v===undefined?calLeft(S.cur):t._v,b=calLeft(k);t._k=k;t._v=b;
 if(a!==b){if(calm())t.textContent=eur(b);else cntRoll(t,a,b)}
 if(c){c.textContent=calCap(k);if(c.animate&&!calm())c.animate([{opacity:0},{opacity:1}],{duration:260})}}
function calEnd(){var c=CT;if(!c)return;cancelAnimationFrame(c.r);var k=c.p>.5?c.k1:c.k0;CT=null;
 if(k!==S.cur){calSel=0;var y=window.scrollY;calGoM(k);var o=document.getElementById("calt"),rl=o&&o.querySelector(".odw");
  if(rl)setTimeout(function(){calSync(y)},520);else return calSync(y);
  c.f.remove();c.sh.remove();calPaint2();return}
 c.f.remove();c.sh.remove();calPaint()}
/* La grille est déjà bonne : on fond la liste tout de suite, le reste de la page se met à jour après le défilement du montant */
function calPaint2(){calPaint();var l=document.getElementById("cale");if(l&&l.animate&&!calm())l.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.2,.8,.2,1)"})}
function calSync(y){if(CT||calHd){calLate=1;return}calLate=0;if(cur!==1||!calOn())return;var a=document.activeElement;if(a&&/INPUT|SELECT/.test(a.tagName))return;anim=false;render()}
var calHd=false,calLate=0;
function calTurn(d){if(CT){if(CT.hold)return;calGo(d>0?1:0,1);return}var k=calShift(S.cur,d);if(k<mk(new Date())||k>limK())return;
 if(calm()){calSel=0;calGoM(k);render();return}
 if(calBegin(d)){calDraw();calGo(d>0?1:0,1)}}
(function(){var g=null;
 document.addEventListener("touchstart",function(e){calMv=0;var w=e.target.closest&&e.target.closest("#cals");if(!w||e.touches.length>1||document.querySelector(".sheet:not(.fx-out)"))return;var t=e.touches[0],r=w.getBoundingClientRect(),q=e.target;
  /* Écoute sur l’élément touché : il quitte la page quand la grille est redessinée, et ses événements ne remonteraient plus */
  if(!q._cal){q._cal=1;q.addEventListener("touchmove",move,{passive:false});q.addEventListener("touchend",end,{passive:true});q.addEventListener("touchcancel",end,{passive:true})}
  calHd=true;g={x:t.clientX,y:t.clientY,H:w.clientHeight,W:r.width,lock:0,low:t.clientY>r.bottom-28,rx:(t.clientX-r.left)/r.width-.5,h:[]};
  if(CT){cancelAnimationFrame(CT.r);CT.hold=1;CT.v=0;g.lock=1;g.y0=calY(g.H,CT.p)}},{passive:true});
 function move(e){if(!g)return;var t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
  if(!g.lock){var hz=Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)*1.15,vt=g.low&&Math.abs(dy)>8;
   if(!hz&&!vt){if(Math.abs(dy)>10){g=null;calHd=false}return}
   var d=(hz?-dx:-dy)>0?1:-1,k=calShift(S.cur,d);
   e.preventDefault();calMv=1;
   if(calm()||(d<0&&(k<mk(new Date())))){g.lock=2;g.no=1;return}
   if(d>0&&k>limK()){g.lock=2;g.no=1;return}
   if(!calBegin(d)){g=null;calHd=false;return}
   CT.hold=1;g.lock=1;g.x=t.clientX;g.y=t.clientY;dx=dy=0;g.y0=calY(g.H,CT.p);if(d<0)g.y0=calY(g.H,.93)}
  e.preventDefault();calMv=1;if(g.no||!CT)return;
  /* Le geste compte dans les deux sens : vers la gauche ou vers le haut, la feuille se lève */
  var pull=-dx*1.25-dy*1.1,p=calInv(g.H,g.y0-pull),n=performance.now();CT.p=Math.max(0,Math.min(.97,p));CT.rz=g.rx*5+dx/g.W*-3;
  g.h.push([n,CT.p]);while(g.h.length>2&&n-g.h[0][0]>90)g.h.shift();calDraw()}
 function end(e){var q=g;g=null;if(!q)return;calHd=false;setTimeout(function(){calMv=0},60);if(q.lock!==1||!CT){if(calLate)calSync();return}
  var h=q.h,v=0,n=performance.now();if(h.length>1&&n-h[h.length-1][0]<70)v=(h[h.length-1][1]-h[0][1])/Math.max(16,h[h.length-1][0]-h[0][0])*1000;
  if(e.type==="touchcancel")v=0;CT.v=Math.max(-5,Math.min(5,v));var pr=CT.p+CT.v*.16;calGo(pr>(CT.d>0?.36:.64)?1:0)}})();
