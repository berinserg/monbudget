/* MonBudget — Clavier iPhone : garde le champ visible */
/* Clavier iPhone : on mesure la place prise par le clavier pour remonter les fenêtres et garder le champ visible */
(function(){var vv=window.visualViewport;if(!vv||!vv.addEventListener)return;var de=document.documentElement;
 function u(){var k=Math.max(0,Math.round(window.innerHeight-vv.height-vv.offsetTop));de.style.setProperty("--kb",k+"px");if(de.classList)de.classList.toggle("kbo",k>80)}
 vv.addEventListener("resize",u);vv.addEventListener("scroll",u);u()})();
document.addEventListener("focusin",function(e){var t=e.target;if(!t||!/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.type==="checkbox")return;setTimeout(function(){try{t.scrollIntoView({block:"center",behavior:"smooth"})}catch(x){}},320)});
