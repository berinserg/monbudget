/* MonBudget — Catégories : listes et catégories perso */
function allCats(){return CATS.concat(S.cats||[]).filter(function(c,j,a){return a.indexOf(c)===j})}
function catOpts(sel,ty){return(ty==="income"?INC:allCats()).map(function(c){return '<option'+(c===sel?' selected':'')+'>'+esc(c)+'</option>'}).join("")}
function catSel(i){return '<select onchange="updC(\''+i.id+'\',this.value)">'+catOpts(i.cat||(i.type==="income"?"Autres revenus":"Autre"),i.type)+'</select>'}
function updF(id,v){S.items.forEach(function(i){if(i.id===id)i.freq=v});save();render();setTimeout(nxDet,120)}
function addCat(){var n=document.getElementById("nc").value.trim();if(!n||allCats().indexOf(n)>-1)return;S.cats=S.cats||[];S.cats.push(n);save();render()}
function delCat(j){S.cats.splice(j,1);save();render()}
