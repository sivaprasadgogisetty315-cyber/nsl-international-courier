(function(){
var W='918686988933';
function url(t){return 'https://wa.me/'+W+'?text='+encodeURIComponent(t)}
document.querySelectorAll('form[data-wa]').forEach(function(f){
  var a=f.querySelector('a.send'),err=f.querySelector('.err'),title=f.getAttribute('data-wa');
  function msg(){var L=[title];f.querySelectorAll('.fld').forEach(function(d){var c=d.querySelector('input,select,textarea');if(!c||!c.value.trim())return;
    var lb=d.querySelector('label').textContent.replace('*','').trim();L.push(lb+': '+c.value.trim())});return L.join('\n')}
  function upd(){a.href=url(msg())}
  f.addEventListener('input',upd);f.addEventListener('change',upd);f.addEventListener('submit',function(e){e.preventDefault()});
  a.addEventListener('click',function(e){var bad=0;f.querySelectorAll('.fld').forEach(function(d){var c=d.querySelector('input,select,textarea');
    var need=d.querySelector('label i');var empty=!c.value.trim();d.classList.toggle('bad',!!(need&&empty));if(need&&empty)bad++});
    if(bad){e.preventDefault();err.classList.add('show');err.textContent='Please fill the '+bad+' highlighted field'+(bad>1?'s':'')+' marked with *.'}else{err.classList.remove('show');upd()}});
  upd()});
})();

(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var top=document.querySelector('.top'),pb=document.querySelector('.pb');
var par=[].slice.call(document.querySelectorAll('[data-p]')),imgs=[].slice.call(document.querySelectorAll('.net figure img'));
imgs.forEach(function(i){i.style.transform='scale(1.14)'});
var tick=false;
function frame(){tick=false;var y=window.scrollY||0,vh=window.innerHeight,h=document.documentElement.scrollHeight-vh;
  if(top)top.classList.toggle('sm',y>30);if(pb)pb.style.width=(h>0?y/h*100:0)+'%';
  if(reduce)return;
  par.forEach(function(e){var r=e.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;e.style.transform='translate3d(0,'+(y*parseFloat(e.getAttribute('data-p'))).toFixed(1)+'px,0)'});
  imgs.forEach(function(i){var r=i.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var d=(r.top+r.height/2-vh/2)*-0.07;i.style.transform='translate3d(0,'+d.toFixed(1)+'px,0) scale(1.14)'});
}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();
if(reduce||!('IntersectionObserver' in window))return;
var sel='.card,.step,.flag,.stat,.quote,.form,.cc,.net figure,.net>div,.sec h2.t,.faq details,.areas,.track .box,.trust>div';
var vh=innerHeight,els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return e.getBoundingClientRect().top>vh*0.92});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var e=x.target;e.classList.add('in');io.unobserve(e);
  setTimeout(function(){e.classList.remove('rv','in','left','right');e.style.removeProperty('--d')},1300)}})},{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(e){var sib=e.parentElement?[].slice.call(e.parentElement.children).filter(function(c){return c.matches(sel)}):[e];var k=Math.max(0,sib.indexOf(e));
  e.style.setProperty('--d',(k%4*0.09).toFixed(2)+'s');e.classList.add('rv');if(e.matches('.net>div'))e.classList.add('left');if(e.matches('.net figure'))e.classList.add('right');io.observe(e)});
var cio=new IntersectionObserver(function(en){en.forEach(function(x){if(!x.isIntersecting)return;var e=x.target,n=+e.getAttribute('data-count'),t0=null;cio.unobserve(e);
  function st(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);e.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)})},{threshold:0.6});
document.querySelectorAll('[data-count]').forEach(function(e){e.textContent='0';cio.observe(e)});
})();

(function(){var t=document.querySelector('.top'),b=document.querySelector('.burger');if(!t||!b)return;
b.addEventListener('click',function(){var o=t.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')});
document.querySelectorAll('.mlist a').forEach(function(a){a.addEventListener('click',function(){t.classList.remove('open');b.setAttribute('aria-expanded','false')})});
addEventListener('resize',function(){if(innerWidth>=900)t.classList.remove('open')});
})();
