// Sends a form to the script behind Otakar's private Google Sheet (code/studio/inbox.gs)
for(const form of document.querySelectorAll('.form')){
  const button=form.querySelector('button'),failed=form.querySelector('.failed'),opened=Date.now();
  // A link such as /write/?about=music tells what the message is about, so that nobody has to choose
  const about=new URLSearchParams(location.search).get('about'),interest=form.querySelector('[name=interest]');
  if(interest)interest.value={collaboration:'Collaboration',music:'Music',website:'Website'}[about]||'';
  button.disabled=false;
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(button.disabled)return;
    button.disabled=true;failed.hidden=true;
    const data=new URLSearchParams(new FormData(form));
    data.set('seconds',Math.round((Date.now()-opened)/1000));
    let ok=false;
    try{ok=!!form.dataset.to&&(await(await fetch(form.dataset.to,{method:'POST',body:data})).json()).ok===true}catch{}
    button.disabled=false;
    if(!ok){failed.hidden=false;return}
    const done=form.nextElementSibling;
    form.hidden=true;done.hidden=false;done.focus();
  });
}
// The privacy bubble opens under a mouse too; a tap, Enter or Escape works everywhere
for(const d of document.querySelectorAll('.privacy')){
  d.firstElementChild.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')d.open=true});
  d.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')d.open=false});
  d.firstElementChild.addEventListener('click',e=>{if(d.matches(':hover')&&matchMedia('(hover:hover)').matches&&e.detail)e.preventDefault()});
  addEventListener('keydown',e=>{if(e.key==='Escape')d.open=false});
  addEventListener('click',e=>{if(!d.contains(e.target))d.open=false});
}
