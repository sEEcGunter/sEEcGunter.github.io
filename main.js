(()=>{const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const t=document.getElementById('type'),s=t.dataset.text;
if(!R){t.textContent='';let i=0;const k=()=>{t.textContent=s.slice(0,++i);if(i<s.length)setTimeout(k,110)};setTimeout(k,300)}
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>R?el.classList.add('in'):io.observe(el));
const L=document.querySelectorAll('.nav nav a');
const so=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)L.forEach(a=>a.classList.toggle('active',a.getAttribute('href')=='#'+x.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(x=>so.observe(x));
const B=document.querySelectorAll('.filters button'),C=document.querySelectorAll('.card');
B.forEach(b=>b.onclick=()=>{B.forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});C.forEach(c=>c.classList.toggle('hide',b.dataset.f!='all'&&c.dataset.cat!=b.dataset.f))});
})();
