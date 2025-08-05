document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
  
          // Agrega clases animadas según tipo de elemento
          if (el.classList.contains('logo-footer')) {
            el.classList.add('opacity-100', 'scale-100', 'translate-y-0');
          } else if (el.classList.contains('redes-footer')) {
            el.classList.add('opacity-100', 'rotate-0');
          } else if (el.classList.contains('creditos-footer')) {
            el.classList.add('opacity-100', 'translate-y-0', 'animate-bounce');
          } else {
            el.classList.add('opacity-100', 'translate-y-0');
          }
  
          el.classList.remove('opacity-0', 'translate-y-10', 'scale-95');
          observer.unobserve(el); // Solo se anima una vez
        }
      });
    }, {
      threshold: 0.1
    });
  
    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el);
    });
  });