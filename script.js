// mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if(navToggle){
  navToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
}

// reveal on scroll for sections & project cards
const io = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .project-card, .skills-grid, .about-grid').forEach(el => {
  io.observe(el);
});

// animate skill bars when skills section enters
const skillsGrid = document.querySelector('.skills-grid');
if(skillsGrid){
  const skillsObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.querySelectorAll('.skill-bar span').forEach(span => {
          const w = span.getAttribute('data-width') || span.style.width || '70%';
          // animate width
          setTimeout(()=> span.style.width = w, 100);
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  skillsObserver.observe(skillsGrid);
}

// set current year in footer
const y = document.getElementById('year');
if(y) y.textContent = new Date().getFullYear();
