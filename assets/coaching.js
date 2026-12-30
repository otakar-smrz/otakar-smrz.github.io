// Shows the coaching page in one language: the one in the address (#en, #cs), the one tapped, or the one of the device. Without this script both are shown.
{
const root=document.documentElement;
const choose=l=>{
  root.dataset.lang=root.lang=l;
  const r=document.querySelector(`[name=language][value=${l==='cs'?'Czech':'English'}]`);if(r)r.checked=true;
};
const named=()=>/^#(en|cs)$/.test(location.hash)&&location.hash.slice(1);
const first=named()||(/^(cs|sk)/i.test(navigator.language)?'cs':'en');
choose(first);
addEventListener('DOMContentLoaded',()=>{
  choose(first);
  // The pill is the switch: tapping the other language swaps the two words
  const links=[...document.querySelectorAll('.pill a')];
  for(const a of links)a.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',a.hash);choose(a.hash.slice(1));links.find(x=>x!==a).focus({preventScroll:true})});
});
addEventListener('hashchange',()=>named()&&choose(named()));
}
