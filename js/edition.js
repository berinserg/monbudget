/* MonBudget — Modifier une dépense */
/* Modifier une dépense : montant, note, catégorie, suppression */
var ed=null;
function edFind(){if(!ed)return null;var l=ed.k==="b"?S.buys:S.items,r=null;l.forEach(function(i){if(i.id===ed.id)r=i});return r}
function edOpen(k,id){ed={k:k,id:id};render();setTimeout(function(){var e=document.getElementById("ed-a");if(e&&e.select){try{e.focus({preventScroll:true})}catch(x){e.focus()}e.select()}},200)}
function edClose(){ed=null;render()}
function edSave(){var it=edFind();if(!it)return edClose();var a=num(document.getElementById("ed-a").value),n=document.getElementById("ed-n").value.trim(),c=document.getElementById("ed-c").value;if(!(a>0))return need(["ed-a"],"Indique un montant");
 var cur=ed.k==="b"?"__shop":(it.cat||"");
 if(c===cur){it.amount=a;it.name=n||it.name}
 else{var d=it.day||1;if(ed.k==="b")S.buys=S.buys.filter(function(b){return b.id!==it.id});else S.items=S.items.filter(function(i){return i.id!==it.id});
  if(c==="__shop")S.buys.push({id:it.id,name:n||it.name,amount:a,day:d});else S.items.push({id:it.id,type:"var",name:n||it.name,amount:a,cat:c,day:d})}
 ed=null;save();render();toast("Dépense modifiée")}
function edDel(){var it=edFind(),k=ed&&ed.k;ed=null;if(!it){render();return}if(k==="b")delB(it.id);else del(it.id)}
function edH(){var it=edFind();if(!ed||!it||tour>=0||nameAsk||remAsk||wz>=0)return"";var cur=ed.k==="b"?"__shop":(it.cat||""),L=qlist();if(L.indexOf(cur)<0)L=L.concat([cur]);
 return '<div class="sheet mid" onclick="if(event.target===this)edClose()"><div class="card tour remc"><h2 style="margin:0 0 10px">Modifier la dépense</h2><div class="row"><span class="n">Montant</span><input id="ed-a" type="number" step="0.01" inputmode="decimal" value="'+it.amount+'" style="width:120px;text-align:right" aria-label="Montant"></div><div class="row"><span class="n">Note</span><input id="ed-n" type="text" value="'+esc(it.name||"")+'" style="width:60%;text-align:right" aria-label="Note"></div><div class="row"><span class="n">Catégorie</span><select id="ed-c" aria-label="Catégorie">'+L.map(function(c){return '<option value="'+esc(c)+'"'+(c===cur?' selected':'')+'>'+esc(c==="__shop"?"Shopping":c)+'</option>'}).join("")+'</select></div><div class="add" style="margin-top:14px"><button style="flex:1;background:var(--fill);color:var(--tx)" onclick="edClose()">Annuler</button><button style="flex:2" onclick="edSave()">Enregistrer</button></div><button class="x" style="margin:12px auto 0;display:block;color:var(--bad)" onclick="edDel()">Supprimer cette dépense</button></div></div>'}
