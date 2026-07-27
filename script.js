const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        console.log(entry)
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }else{
            entry.target.classList.remove('show');
        }
    })
});

const hiddenElementsRight = document.querySelectorAll('.hidden-animate-right');
hiddenElementsRight.forEach((el) => observer.observe(el));

const hiddenElementsLeft = document.querySelectorAll('.hidden-animate-left');
hiddenElementsLeft.forEach((el) => observer.observe(el));


const button = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');

  button.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  
// Function to sync navbar background with active slide
function syncNavWithSlide(activeSlideElement) {
  const nav = document.querySelector('nav');
  // Extract background-image from active slide
  const slideBg = window.getComputedStyle(activeSlideElement).backgroundImage;
  
  // Set navbar background
  nav.style.backgroundImage = slideBg;
  nav.style.backgroundSize = 'cover';
  nav.style.backgroundPosition = 'top center'; // Align top of image with nav
}