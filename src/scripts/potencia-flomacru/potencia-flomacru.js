document.addEventListener("DOMContentLoaded", function () {
    const texts = document.querySelectorAll(".reveal-text");
    const images = document.querySelectorAll(".reveal-img");
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-10");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
  
    // Aseguramos que inicialmente tengan estas clases (si aún no las tienen)
    texts.forEach(el => {
      el.classList.add("opacity-0", "translate-y-10");
      observer.observe(el);
    });
  
    images.forEach(el => {
      el.classList.add("opacity-0", "scale-105");
      observer.observe(el);
    });
  });