/* MonBudget — Navigation : onglets et balayage */
var dir=0;
function goHome(){rg=null;qa=false;nfOpen=false;if(cur===0){render();goTop()}else tab(0)}
function tab(n){qa=false;if(n>=2&&n<4&&S.cur>mk(new Date()))go(mk(new Date()),1);if(n===4&&cur===4)rg=null;dir=n>cur?1:n<cur?-1:0;cur=n;anim=true;render()}
function swipeTab(d){if(cur===4&&rg&&d<0){rgo(null);return}var n=cur+d;if(n<0||n>4)return;if(n>=2&&n<4&&S.cur>mk(new Date()))go(mk(new Date()),1);dir=d;cur=n;anim=true;render()}
var tx=0,ty=0;
document.addEventListener("touchstart",function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
document.addEventListener("touchend",function(e){var t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;if(Math.abs(dx)<60||Math.abs(dy)>45||Math.abs(dx)<Math.abs(dy)*2||tour>=0||qa||nfOpen||document.querySelector(".sheet:not(.fx-out)"))return;if(e.target.closest&&e.target.closest("#cals,#pva,.frise,.slides,.chips,textarea,input,select,[contenteditable]"))return;if(dx<0&&e.target.closest&&e.target.closest("[data-swd]"))return;swipeTab(dx<0?1:-1)},{passive:true});
