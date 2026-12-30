// Shows the coaching page in one language: the one in the address (#en, #cs), the one tapped, or the one of the device. Without this script both are shown.
{
const root=document.documentElement;
const choose=l=>{
  root.dataset.lang=root.lang=l;
  for(const a of document.querySelectorAll('.switch a'))a.toggleAttribute('aria-current',a.hash==='#'+l);
  const r=document.querySelector(`[name=language][value=${l==='cs'?'Czech':'English'}]`);if(r)r.checked=true;
};
const named=()=>/^#(en|cs)$/.test(location.hash)&&location.hash.slice(1);
const first=named()||(/^(cs|sk)/i.test(navigator.language)?'cs':'en');
choose(first);
addEventListener('DOMContentLoaded',()=>{
  choose(first);
  // The buttons at the top lead to the text; the switch stays where the reader is
  for(const a of document.querySelectorAll('.say .button'))a.addEventListener('click',()=>choose(a.hash.slice(1)));
  for(const a of document.querySelectorAll('.switch a'))a.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',a.hash);choose(a.hash.slice(1))});
});
addEventListener('hashchange',()=>named()&&choose(named()));
}
