tailwind.config = {
    theme: {
      extend: {
        colors: {
          blueprint: '#16233A',
          blueprint2:'#1F3453',
          paper:     '#ECE7DA',
          safety:    '#F5B324',
          rust:      '#C1502E',
          steel:     '#7D8794',
          ink:       '#0E1620',
        },
        fontFamily: {
          display: ['Oswald', 'sans-serif'],
          body:    ['Archivo', 'sans-serif'],
          mono:    ['"Space Mono"', 'monospace'],
        },
      },
    },
  };

 // Hero background carousel
  (function(){
    const slides = Array.from(document.querySelectorAll('#heroCarousel .hero-slide'));
    const dots   = Array.from(document.querySelectorAll('.hero-dot'));
    let current = 0;
    let timer = null;
    const DURATION = 6000;

    function show(i){
      current = (i + slides.length) % slides.length;
      slides.forEach((img, idx) => img.classList.toggle('opacity-0', idx !== current));
      slides.forEach((img, idx) => img.classList.toggle('opacity-60', idx === current));
      dots.forEach((d, idx) => {
        d.classList.toggle('bg-safety', idx === current);
        d.classList.toggle('bg-paper/30', idx !== current);
      });
    }

    function start(){ timer = setInterval(() => show(current + 1), DURATION); }
    function stop(){ clearInterval(timer); }

    dots.forEach(d => d.addEventListener('click', () => {
      show(parseInt(d.dataset.i, 10));
      stop(); start();
    }));

   show(0);
   start();
  })();


// Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
 
  // Fade-up reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
