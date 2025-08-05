document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll("[data-animate]");
  
    elements.forEach(el => {
      el.classList.add(
        "opacity-0",
        "translate-y-10",
        "transition-all",
        "duration-[3000ms]",  // duración más lenta
        "ease-out"
      );
    });
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("opacity-0", "translate-y-10");
          entry.target.classList.add("opacity-100", "translate-y-0");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05  // empieza a animar antes, más visible
    });
  
    elements.forEach(el => observer.observe(el));
  });