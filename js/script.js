// Upgraded Travel Landing Page JavaScript
(function(){
  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('wl_theme');
  if(saved === 'light') document.body.classList.add('light');
  updateToggleIcon();
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    localStorage.setItem('wl_theme', isLight ? 'light' : 'dark');
    updateToggleIcon();
  });
  function updateToggleIcon(){ themeToggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌙'; }

  // Parallax layers
  const layers = document.querySelectorAll('.parallax-layer');
  function onScroll(){
    const scrolled = window.pageYOffset;
    layers.forEach(layer => {
      const speed = parseFloat(layer.getAttribute('data-speed') || '0.5');
      const y = -(scrolled * speed);
      layer.style.transform = `translateY(${y}px)`;
    });
    // show sticky CTA after some scroll
    const sticky = document.getElementById('stickyCta');
    if(window.pageYOffset > 360) sticky.classList.add('visible'); else sticky.classList.remove('visible');
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Animate hero icons on load/scroll
  const icons = document.querySelectorAll('.icon');
  function revealIcons(){ icons.forEach((el,i)=>{ el.style.opacity = 1; el.style.transform = 'translateY(0)'; }); }
  window.addEventListener('load', revealIcons);

  // Carousel (same as before)
  const track = document.getElementById('track');
  const slides = Array.from(track.children);
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const dotsNav = document.getElementById('dots');
  let currentIndex = 0;
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 4000;

  function createDots(){
    slides.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.dataset.index = i;
      btn.addEventListener('click', () => { goToSlide(i); resetAutoplay(); });
      dotsNav.appendChild(btn);
    });
    updateDots();
  }
  function updateDots(){ Array.from(dotsNav.children).forEach((b,i)=> b.classList.toggle('active', i === currentIndex)); }
  function goToSlide(index){ currentIndex = (index + slides.length) % slides.length; const amount = -currentIndex * 100; track.style.transform = `translateX(${amount}%)`; updateDots(); }
  prevBtn.addEventListener('click', ()=>{ goToSlide(currentIndex - 1); resetAutoplay(); });
  nextBtn.addEventListener('click', ()=>{ goToSlide(currentIndex + 1); resetAutoplay(); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'ArrowLeft'){ goToSlide(currentIndex - 1); resetAutoplay(); } if(e.key === 'ArrowRight'){ goToSlide(currentIndex + 1); resetAutoplay(); } });
  (function(){ let startX = 0, deltaX = 0; track.addEventListener('touchstart', (e)=> startX = e.touches[0].clientX ); track.addEventListener('touchmove', (e)=> deltaX = e.touches[0].clientX - startX ); track.addEventListener('touchend', ()=>{ if(Math.abs(deltaX) > 50){ if(deltaX < 0) goToSlide(currentIndex + 1); else goToSlide(currentIndex - 1); } deltaX = 0; resetAutoplay(); }); })();
  function autoplay(){ autoplayTimer = setInterval(()=> { goToSlide(currentIndex + 1); }, AUTOPLAY_DELAY); }
  function resetAutoplay(){ clearInterval(autoplayTimer); autoplay(); }
  createDots(); goToSlide(0); autoplay();

  // Reveal on scroll for destinations
  const revealEls = document.querySelectorAll('.dest');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('reveal'); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // Sticky CTA close
  const ctaClose = document.getElementById('ctaClose');
  ctaClose.addEventListener('click', ()=> { document.getElementById('stickyCta').style.display = 'none'; });

  // Contact form integration with Formspree (demo-friendly)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const action = form.getAttribute('action') || '';
    if(action.includes('{your-form-id}') || action.trim() === ''){
      status.textContent = 'Please configure the Formspree form action in index.html with your form ID.';
      return;
    }
    status.textContent = 'Sending…';
    const formData = new FormData(form);
    try{
      const res = await fetch(action, { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } });
      if(res.ok){ status.textContent = 'Message sent! Thank you.'; form.reset(); } else { const json = await res.json(); status.textContent = json.error || 'Error sending message.'; }
    }catch(err){ status.textContent = 'Network error while sending message.'; console.error(err); }
  });

})();