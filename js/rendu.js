/* MonBudget — Rendu : dessin de l’écran, onglets, icônes */
function render(){
 try{dedupePh()}catch(e){}
 var t=totals(),h="";
 applyTheme();var tb=document.getElementById("tb");if(!tb._b){tb.innerHTML=TABS.map(function(n,j){return '<button onclick="tab('+j+')" aria-label="'+n+'">'+ic(TI[j],22)+'<span class="tl">'+n+'</span></button>'}).join("");tb._b=1}
 if(tb.children)for(var q=0;q<tb.children.length;q++)tb.children[q].classList.toggle("on",q===cur);
 var ey=document.getElementById("eye");if(ey)ey.innerHTML=hideOn()?EYE1:EYE0;
 if(cur===0)h+=hello();if(cur<2)h+=frise();
 h+=cur===0?home(t):cur===1?budget(t):cur===2?projets(t):cur===3?bilan(t):reglages();
 var ap=document.getElementById("app");ap.innerHTML=h+tourH()+nameH()+remH()+wzH()+edH()+nfH()+newsH()+bilH();bellUpd();
 if(anim){ap.className="";void ap.offsetWidth;ap.className=dir>0?"enter r":dir<0?"enter l":"enter";dir=0;anim=false}
 var f=document.getElementById("fr"),a=document.querySelector(".chip.on");if(f&&a)f.scrollLeft=a.offsetLeft-f.clientWidth/2+a.clientWidth/2;
 var sl=document.getElementById("sl");if(sl)sl.scrollLeft=tour*sl.clientWidth;
}
var TABS=["Accueil","Budget","Objectifs","Bilan","Réglages"],TI=["home","wallet","target","chart","sliders"],ex=null;
var IC={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',wallet:'<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.6"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.1"/>',chart:'<path d="M5 20v-8M12 20V4M19 20v-5"/>',sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',plus:'<path d="M12 5v14M5 12h14"/>',down:'<path d="M6 9l6 6 6-6"/>',up:'<path d="M18 15l-6-6-6 6"/>',left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>'};
function ic(n,s){return '<svg class="ic" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>'}
function mono(s){return '<svg class="mono" width="'+s+'" height="'+s+'" viewBox="0 0 180 180" aria-hidden="true"><defs><linearGradient id="bmi" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#2f2873"/><stop offset=".6" stop-color="#16133a"/><stop offset="1" stop-color="#0d0c1c"/></linearGradient><radialGradient id="bmw" cx=".25" cy="0" r=".9"><stop offset="0" stop-color="#7b6cf6" stop-opacity=".55"/><stop offset="1" stop-color="#7b6cf6" stop-opacity="0"/></radialGradient></defs><rect width="180" height="180" rx="40" fill="url(#bmi)"/><rect width="180" height="180" rx="40" fill="url(#bmw)"/><path fill="#fff" d="M38.0 124V99.24382384532761A10.612244897959185 10.612244897959185 0 0 1 59.22448979591837 99.24382384532761V124Z"/><path fill="#fff" d="M65.59183673469389 124V77.13856068743287A10.612244897959185 10.612244897959185 0 0 1 86.81632653061226 77.13856068743287V124Z"/><path fill="#fff" d="M93.18367346938776 124V90.4017185821697A10.612244897959185 10.612244897959185 0 0 1 114.40816326530613 90.4017185821697V124Z"/><path fill="#fff" d="M120.77551020408163 124V59.45435016111708A10.612244897959185 10.612244897959185 0 0 1 142.0 59.45435016111708V124Z"/></svg>'}
function about(){return '<div class="card about v2"><div class="abt"><span style="color:var(--tx)">'+mono(44)+'</span><div><b>MonBudget</b><div class="mut" style="letter-spacing:.14em;font-weight:600;font-size:10px;margin-top:2px">A BERINSERG PRODUCT</div><div class="mut" style="margin-top:2px">Version '+MB_V+'</div></div></div><button class="abn" onclick="newsOn=true;render()"><span>Nouveautés de cette version</span>'+ic("right",18)+'</button></div>'}
