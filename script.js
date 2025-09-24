
document.addEventListener('DOMContentLoaded', function(){
  // Typing effect
  document.querySelectorAll('.typing').forEach(function(el){
    const text = el.getAttribute('data-text') || el.textContent || '';
    let idx = 0;
    el.textContent = '';
    function type(){
      if(idx <= text.length){ el.textContent = text.substring(0, idx); idx++; setTimeout(type, 80); }
    }
    type();
  });

  // Intersection observer for animations
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting){ ent.target.classList.add('visible'); }
    });
  }, {threshold:0.15});
  document.querySelectorAll('.service-anim, .card-zoom, .card-anim, .form-anim').forEach(el=> obs.observe(el));

  // Scroll top button
  const scrollBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 250) scrollBtn.style.display = 'block'; else scrollBtn.style.display = 'none';
  });
  scrollBtn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
});
