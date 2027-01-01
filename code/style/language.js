// Shows the coaching and contact pages in one language: the one in the address (#en, #cs), the one tapped, the one chosen before, or the one of the device. Without this script both are shown.
{
const root=document.documentElement;
const choose=l=>{
  root.dataset.lang=root.lang=l;
  const r=document.querySelector('[name=language]');if(r)r.value=l==='cs'?'Czech':'English';
};
const named=()=>/^#(en|cs)$/.test(location.hash)&&location.hash.slice(1);
// The choice is remembered in this browser only, so that it holds on every page. The address counts only on the first visit, so going back keeps the choice too
const keep=l=>{try{localStorage.setItem('lang',l)}catch{}};
const kept=()=>{try{return localStorage.getItem('lang')}catch{}};
const first=history.state?.seen&&kept()||named()||kept()||(/^(cs|sk)/i.test(navigator.language)?'cs':'en');
if(named()){keep(first);history.replaceState({seen:true},'')}
choose(first);
addEventListener('DOMContentLoaded',()=>{
  choose(first);
  // The pill is the switch: tapping the other language swaps the two words
  const links=[...document.querySelectorAll('.pill a')];
  for(const a of links)a.addEventListener('click',e=>{e.preventDefault();history.replaceState({seen:true},'',a.hash);keep(a.hash.slice(1));choose(a.hash.slice(1));links.find(x=>x!==a).focus({preventScroll:true})});
});
addEventListener('hashchange',()=>{if(named()){keep(named());choose(named())}});
addEventListener('pageshow',e=>e.persisted&&kept()&&choose(kept()));
}
