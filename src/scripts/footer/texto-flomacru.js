// Animación: entrada de izquierda a derecha con fade
document.addEventListener('DOMContentLoaded', () => {
    const leftObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-x-0');
          entry.target.classList.remove('opacity-0', '-translate-x-10');
          leftObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });
  
    document.querySelectorAll('[data-animate-left]').forEach(el => {
      leftObserver.observe(el);
    });
  });