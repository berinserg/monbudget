/* MonBudget — Heures des notifications. Le même calcul sert à l'app et au script qui envoie (outils/rappels).
   x = {soir:"20:00" ou "", sal:[jours du mois], fait:"2026-12-24", tz}. loc(ms, tz) = "2026-12-24 20:00" à l'heure de la personne */
function ntMur(d,h,tz,loc){var u=Date.parse(d+"T"+h+":00Z"),t=u;for(var i=0;i<2;i++)t=u-(Date.parse(loc(t,tz).replace(" ","T")+":00Z")-t);return t}
/* Rappels prévus de a (compris) à b (compris), n au plus */
function ntCren(x,a,b,n,loc){var o=[],q=Date.parse(loc(a,x.tz).slice(0,10)+"T12:00:00Z");
 for(var i=0;i<400&&o.length<n;i++){var j=new Date(q+i*864e5),d=j.toISOString().slice(0,10),fin=new Date(Date.UTC(j.getUTCFullYear(),j.getUTCMonth()+1,0)).getUTCDate(),l=[];
  if((x.sal||[]).some(function(s){return Math.min(s,fin)===j.getUTCDate()}))l.push({g:"sal",t:ntMur(d,"09:00",x.tz,loc)});
  if(x.soir&&x.fait!==d)l.push({g:"soir",t:ntMur(d,x.soir,x.tz,loc)});
  l.sort(function(y,z){return y.t-z.t}).forEach(function(c){if(c.t>=a&&c.t<=b)o.push(c)});
  if(ntMur(d,"00:00",x.tz,loc)>b)break}
 return o.slice(0,n)}
var NT_JAMAIS=9e15;
function ntSuite(x,apres,loc){var c=ntCren(x,apres+1,NT_JAMAIS,1,loc)[0];return c?c.t:NT_JAMAIS}
