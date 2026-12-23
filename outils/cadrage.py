"""Recadre tous les logos (js/icones.js et dessins maison de js/logos.js) pour qu'ils remplissent la pastille.
Chaque signe est mesuré à l'écran, centré, et occupe 78 % de la pastille (jusqu'à 86 % s'il est allongé).
Lancer depuis la racine du dépôt, après outils/icones.mjs : python3 outils/cadrage.py (demande playwright)."""
import re
from playwright.sync_api import sync_playwright
P='js/icones.js'
PLEIN={'spotify','facebook','orange'}   # signes qui débordent exprès : cadrage gardé
BORD={'bookingdotcom','lidl','darty'}      # signes carrés : bord à bord
OEIL={'video':(-.035,0)}                # centrage à l'œil (part de la pastille) : triangle « lecture »
src=re.sub(r'\n/\* Cadrage des dessins maison.*','',open(P,encoding='utf8').read(),flags=re.S).rstrip()+'\n'
JS='''async()=>{const N=480,A=-6,W=36,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});
 const box=async inner=>{const m=new Image();m.src='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+N+'" height="'+N+'" viewBox="'+[A,A,W,W].join(' ')+'" color="#000">'+inner+'</svg>');await m.decode();
  x.clearRect(0,0,N,N);x.drawImage(m,0,0);const d=x.getImageData(0,0,N,N).data;let l=N,t=N,r=0,b=0;for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(d[(j*N+i)*4+3]>100){if(i<l)l=i;if(i>=r)r=i+1;if(j<t)t=j;if(j>=b)b=j+1}
  return[l,t,r,b].map(v=>v*W/N+A)};
 const o={b:{},l:{}};for(const k in BRI)o.b[k]=await box('<path d="'+BRI[k][3]+'"/>');for(const k in LG)o.l[k]=await box(LG[k][2]);return o}'''
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page()
    g.add_script_tag(content=src);g.add_script_tag(content=re.sub(r'\n/\* Mots reconnus.*','',open('js/logos.js',encoding='utf8').read(),flags=re.S))
    m=g.evaluate(JS);b.close()
def cadre(k,b):
    if k in BORD: return '0 0 24 24'
    w,h=b[2]-b[0],b[3]-b[1];M=max(w,h);v=M/(.78+.08*min(1,2*(1-min(w,h)/M)))
    dx,dy=OEIL.get(k,(0,0));f=lambda n:('%.2f'%n).rstrip('0').rstrip('.')
    return ' '.join(map(f,((b[0]+b[2]-v)/2+dx*v,(b[1]+b[3]-v)/2+dy*v,v,v)))
for k,b in m['b'].items():
    if k in PLEIN: continue
    src,n=re.subn(r'(?m)^("%s":\["[^"]*","[^"]*",")[^"]*'%re.escape(k),lambda q:q[1]+cadre(k,b),src);assert n==1,k
src+='/* Cadrage des dessins maison (logos.js), fabriqué par outils/cadrage.py */\nvar LGV={'+','.join('%s:"%s"'%(k,cadre(k,b)) for k,b in m['l'].items())+'};\n'
open(P,'w',encoding='utf8').write(src);print(len(m['b']),len(m['l']))
