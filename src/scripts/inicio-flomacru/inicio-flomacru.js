document.addEventListener("DOMContentLoaded", () => {
    const animatedElements = document.querySelectorAll('[data-animate]');
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll('.opacity-0');
          children.forEach((el) => {
            el.classList.remove('opacity-0', 'translate-y-10');
          });
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });
  
    animatedElements.forEach(el => observer.observe(el));
  });