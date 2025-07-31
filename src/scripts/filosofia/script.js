// Activa animaciones con Intersection Observer al hacer scroll
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
          observer.unobserve(entry.target); // se anima solo una vez
        }
      });
    }, {
      threshold: 0.1
    });
  
    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el);
    });
  });