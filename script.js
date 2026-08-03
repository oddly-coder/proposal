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




  // Project lightbox
  (function(){
    const projects = [
      { src: './images/image1.jpg', alt: 'Riverside Overpass structural project', tag: 'Structural', title: 'Riverside Overpass', meta: 'Millbrook County · 2024' },
      { src: './images/image2.jpg', alt: 'Harborline Distribution site development project', tag: 'Site Development', title: 'Harborline Distribution Center', meta: 'Port District · 2023' },
      { src: './images/image3.jpg', alt: 'County Route 9 realignment road project', tag: 'Roadworks', title: 'County Route 9 Realignment', meta: 'Ashford Township · 2023' },
      { src: './images/image1.jpg', alt: 'Cedar Grove residential subdivision project', tag: 'Land Development', title: 'Cedar Grove Subdivision', meta: 'Ashford Township · 2022' },
      { src: './images/image2.jpg', alt: 'Municipal water treatment facility civil works', tag: 'Municipal', title: 'Water Treatment Facility Expansion', meta: 'City of Millbrook · 2022' },
      { src: './images/image3.jpg', alt: 'Millbrook County Courthouse renovation project', tag: 'Renovation', title: 'Millbrook County Courthouse Renovation', meta: 'Millbrook County · 2021' },
    ];

    const lightbox   = document.getElementById('lightbox');
    const imgEl      = document.getElementById('lightboxImg');
    const tagEl      = document.getElementById('lightboxTag');
    const titleEl    = document.getElementById('lightboxTitle');
    const metaEl     = document.getElementById('lightboxMeta');
    const countEl    = document.getElementById('lightboxCount');
    const closeBtn   = document.getElementById('lightboxClose');
    const prevBtn    = document.getElementById('lightboxPrev');
    const nextBtn    = document.getElementById('lightboxNext');
    const total      = projects.length;

    let current = 0;

    function render(){
      const p = projects[current];
      imgEl.src = p.src;
      imgEl.alt = p.alt;
      tagEl.textContent = p.tag;
      titleEl.textContent = p.title;
      metaEl.textContent = p.meta;
      countEl.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    }
    function open(i){
      current = i;
      render();
      lightbox.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
    function close(){
      lightbox.classList.add('hidden');
      document.body.style.overflow = '';
    }
    function next(){ current = (current + 1) % total; render(); }
    function prev(){ current = (current - 1 + total) % total; render(); }

    document.querySelectorAll('.project-trigger').forEach(btn => {
     btn.addEventListener('click', () => open(parseInt(btn.dataset.project, 10)));
   });

    closeBtn.addEventListener('click', close);
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox || e.target.classList.contains('bg-ink/95')) close(); });

    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });
  })();