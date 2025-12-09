// Year
document.getElementById('y').textContent = new Date().getFullYear();

// Mobile menu (simple)
const burger = document.getElementById('burger');
const header = document.getElementById('header');
burger?.addEventListener('click', () => {
  const nav = header.querySelector('.nav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.gap = '12px';
});

// Subtle tilt for hero cards
const tilt = document.querySelector('[data-tilt]');
if (tilt) {
  tilt.addEventListener('mousemove', e => {
    const r = tilt.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width/2) / r.width;
    const y = (e.clientY - r.top - r.height/2) / r.height;
    tilt.style.transform = `rotateX(${ -y*6 }deg) rotateY(${ x*8 }deg)`;
  });
  tilt.addEventListener('mouseleave', ()=> tilt.style.transform = '');
}

// Reveal on scroll
const reveals = [...document.querySelectorAll('.reveal')];
const rObs = new IntersectionObserver((ents)=>{
  ents.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
},{threshold:.15});
reveals.forEach(el=>rObs.observe(el));

// Scroll-zoom stack
const cards = [...document.querySelectorAll('.stack-card')];
let active = -1;
const cObs = new IntersectionObserver((entries)=>{
  const visible = entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
  if(!visible) return;
  const idx = cards.indexOf(visible.target);
  if(idx===active) return;

  if(active>=0){
    const old = cards[active];
    old.classList.remove('active');
    old.classList.add('leaving');
    setTimeout(()=>old.classList.remove('leaving'), 700);
  }
  cards[idx].classList.add('active');
  active = idx;
},{ rootMargin:"-20% 0px -20% 0px", threshold: Array.from({length:21},(_,i)=>i/20) });
cards.forEach(c=>cObs.observe(c));
window.addEventListener('load', ()=>{ if(cards[0] && window.scrollY<20) cards[0].classList.add('active'); });
