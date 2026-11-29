(function(){
"use strict";
var d=document,de=d.documentElement,$=function(i){return d.getElementById(i)};
var reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var th=$("theme");
if(th)th.addEventListener("click",function(){var n=de.getAttribute("data-theme")==="dark"?"light":"dark";de.setAttribute("data-theme",n);put("hs-theme",n)});
var nav=$("nav"),mb=$("menu");
function closeNav(){if(nav)nav.classList.remove("open");if(mb)mb.setAttribute("aria-expanded","false")}
if(mb&&nav){
  mb.addEventListener("click",function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",String(o))});
  nav.addEventListener("click",function(e){if(e.target.tagName==="A")closeNav()});
  d.addEventListener("keydown",function(e){if(e.key==="Escape")closeNav()});
}
var hd=d.querySelector("header"),pg=$("prog"),tick=false,pars=d.querySelectorAll("[data-par]");
function onScroll(){
  tick=false;var y=window.scrollY||de.scrollTop,h=de.scrollHeight-de.clientHeight;
  if(hd){if(y>6)hd.classList.add("sc");else hd.classList.remove("sc")}
  if(pg)pg.style.width=(h>0?y/h*100:0)+"%";
  if(!reduced)Array.prototype.forEach.call(pars,function(e){e.style.transform="translateY("+(y*parseFloat(e.getAttribute("data-par"))).toFixed(1)+"px)"});
  if(window.hsScroll)window.hsScroll(y);
}
window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();
function count(el){
  var to=parseFloat(el.getAttribute("data-to")),suf=el.getAttribute("data-suf")||"";
  if(reduced||!to){el.textContent=to+suf;return}
  var st=performance.now();
  (function s(n){var p=Math.min(1,(n-st)/1400),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e)+suf;if(p<1)requestAnimationFrame(s)})(st);
}
function show(el){el.classList.add("in");Array.prototype.forEach.call(el.querySelectorAll(".cnt"),count)}
var rv=d.querySelectorAll(".rv");
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){show(x.target);io.unobserve(x.target)}})},{threshold:0.15});
  Array.prototype.forEach.call(rv,function(e){io.observe(e)});
}else Array.prototype.forEach.call(rv,show);
Array.prototype.forEach.call(d.querySelectorAll("[data-marquee]"),function(t){t.innerHTML+=t.innerHTML});
var dlg=$("legaldlg"),lb=$("legal"),lx=$("legalx");
if(dlg&&lb){
  lb.addEventListener("click",function(){if(typeof dlg.showModal==="function")dlg.showModal();else dlg.setAttribute("open","")});
  lx.addEventListener("click",function(){if(typeof dlg.close==="function")dlg.close();else dlg.removeAttribute("open")});
}
})();
