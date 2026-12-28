{
// English translation of the sentence under the pointer, in focus, or tapped
const tip=document.getElementById('tip');let now=null;
const hide=()=>{tip.hidden=true;now?.removeAttribute('aria-describedby');now=null};
const show=(t,x)=>{if(now!==t)hide();now=t;tip.textContent=t.dataset.en;tip.hidden=false;t.setAttribute('aria-describedby','tip');
  const r=t.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,c=x??r.left+r.width/2;
  tip.style.left=Math.max(12,Math.min(c-w/2,document.documentElement.clientWidth-w-12))+'px';
  tip.style.top=(r.top-h-10>8?r.top-h-10:r.bottom+10)+'px'};
for(const t of document.querySelectorAll('.t')){
  t.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&show(t,e.clientX));
  t.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&hide());
  t.addEventListener('focus',()=>t.matches(':focus-visible')&&show(t));
  t.addEventListener('blur',hide);
  t.addEventListener('click',e=>show(t,e.clientX));
}
addEventListener('scroll',()=>now&&(now===document.activeElement?show(now):hide()),{passive:true});
addEventListener('keydown',e=>e.key==='Escape'&&hide());
}
