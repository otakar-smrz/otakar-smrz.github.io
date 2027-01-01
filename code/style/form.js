// Sends a form to the script behind Otakar's private Google Sheet (code/studio/inbox.gs)
for(const form of document.querySelectorAll('.form')){
  const button=form.querySelector('button'),failed=form.querySelector('.failed'),opened=Date.now();
  // A link such as /contact/?why=Music&why=Coaching switches these topics on
  const topics=[...form.querySelectorAll('[name=why]')],why=new URLSearchParams(location.search).getAll('why').map(w=>w.toLowerCase());
  for(const t of topics)t.checked=why.includes(t.value.toLowerCase());
  const ask=()=>form.classList.toggle('coaching',topics.some(t=>t.checked&&t.value==='Coaching'));
  form.addEventListener('change',ask);ask();
  button.disabled=false;
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(button.disabled)return;
    button.disabled=true;failed.hidden=true;
    const data=new URLSearchParams(new FormData(form));
    data.delete('why');data.set('interest',topics.filter(t=>t.checked).map(t=>t.value).join(', '));
    data.set('seconds',Math.round((Date.now()-opened)/1000));
    let ok=false;
    try{ok=!!form.dataset.to&&(await(await fetch(form.dataset.to,{method:'POST',body:data})).json()).ok===true}catch{}
    button.disabled=false;
    if(!ok){failed.hidden=false;return}
    const done=form.nextElementSibling;
    form.hidden=true;done.hidden=false;done.focus();
  });
}
