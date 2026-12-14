/* MonBudget — Catégories : listes et catégories perso */
function allCats(){return CATS.concat(S.cats||[]).filter(function(c,j,a){return a.indexOf(c)===j})}
function catOpts(sel,ty){return(ty==="income"?INC:allCats()).map(function(c){return '<option'+(c===sel?' selected':'')+'>'+esc(c)+'</option>'}).join("")}
function catSel(i){return '<select onchange="updC(\''+i.id+'\',this.value)">'+catOpts(i.cat||(i.type==="income"?"Autres revenus":"Autre"),i.type)+'</select>'}
function updF(id,v){S.items.forEach(function(i){if(i.id===id)i.freq=v});save();render();setTimeout(nxDet,120)}
function catCard(){var h='<div class="card"><h2>Mes catégories</h2><div class="mut">Ajoute tes propres catégories de dépenses.</div>';(S.cats||[]).forEach(function(c,j){h+='<div class="row"><span class="n">'+esc(c)+'</span><button class="x" onclick="delCat('+j+')" aria-label="Supprimer">'+ic("x",16)+'</button></div>'});return h+'<div class="add"><input id="nc" placeholder="Nouvelle catégorie"><button onclick="addCat()">'+ic("plus",20)+'</button></div></div>'}
function addCat(){var n=document.getElementById("nc").value.trim();if(!n||allCats().indexOf(n)>-1)return;S.cats=S.cats||[];S.cats.push(n);save();render()}
function delCat(j){S.cats.splice(j,1);save();render()}
