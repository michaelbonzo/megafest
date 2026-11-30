{
// footer year
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());

// gallery: filters + lightbox
const figs=[...document.querySelectorAll('.masonry figure')];
if(figs.length){
  const chips=document.querySelectorAll('[data-filter]');
  chips.forEach(c=>c.addEventListener('click',()=>{
    chips.forEach(x=>{x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)});
    const f=c.dataset.filter;
    figs.forEach(g=>g.classList.toggle('hide',f!=='all'&&!g.dataset.cat.split(' ').includes(f)));
  }));
  const lb=document.getElementById('lb'),li=lb.querySelector('img'),lp=lb.querySelector('p');
  let cur=0;
  const vis=()=>figs.filter(g=>!g.classList.contains('hide'));
  const show=i=>{const v=vis();cur=(i+v.length)%v.length;const g=v[cur],im=g.querySelector('img');li.src=im.src;li.alt=im.alt;lp.textContent=g.querySelector('figcaption').textContent};
  const open=g=>{show(vis().indexOf(g));lb.classList.add('open');lb.querySelector('.x').focus()};
  const close=()=>lb.classList.remove('open');
  figs.forEach(g=>{g.tabIndex=0;g.setAttribute('role','button');
    g.addEventListener('click',()=>open(g));
    g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(g)}})});
  lb.querySelector('.x').onclick=close;
  lb.querySelector('.pv').onclick=()=>show(cur-1);
  lb.querySelector('.nx').onclick=()=>show(cur+1);
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1)});
}

// contact form: opens the visitor's email app addressed to Megafest
const form=document.getElementById('cform');
if(form){
  const topics={nomination:'Award nomination',membership:'Membership',training:'Business trainings',magazine:'Magazine feature or advertising',sponsorship:'Sponsorship',leadership:'Leadership Forum',solutions:'Business solutions'};
  const sel=form.querySelector('select[name=topic]');
  const setTopic=go=>{const t=topics[location.hash.slice(1)];if(t){sel.value=t;if(go)form.scrollIntoView({block:'center'})}};
  setTopic(false);window.addEventListener('hashchange',()=>setTopic(true));
  form.addEventListener('submit',e=>{
    e.preventDefault();const note=document.getElementById('fnote');
    const v=n=>form.elements[n].value.trim();
    if(!v('name')||!v('email').includes('@')||!v('message')){note.textContent='Please add your name, a valid email address and a message.';return}
    const to=sel.value==='Award nomination'?'megafestawards@gmail.com':'megafestholdings@gmail.com';
    const body=`Name: ${v('name')}\nEmail: ${v('email')}\nPhone: ${v('phone')}\nOrganisation: ${v('org')}\n\n${v('message')}`;
    location.href=`mailto:${to}?subject=${encodeURIComponent('Website enquiry: '+sel.value)}&body=${encodeURIComponent(body)}`;
    note.textContent=`Your email app should open with your message to ${to}, ready to send.`;
  });
}
}
