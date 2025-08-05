
(() => {
  document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Referencias ---------- */
    const toggle   = document.getElementById('menuToggle');
    const nav      = document.getElementById('navMenu');
    const navLinks = nav.querySelectorAll('[data-link]');
    const sections = document.querySelectorAll('.section-observed');

    /* ---------- 1. Abre / cierra menú ---------- */
    toggle.addEventListener('click', () => {
      nav.classList.toggle('opacity-0');
      nav.classList.toggle('-translate-y-3');
      nav.classList.toggle('pointer-events-none');
    });

    /* Cierra al pulsar un enlace (solo en móvil) */
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.getComputedStyle(toggle).display !== 'none') {
          nav.classList.add('opacity-0', '-translate-y-3', 'pointer-events-none');
        }
      });
    });

    /* Cierra al hacer clic fuera */
    document.addEventListener('click', e => {
      const inside = nav.contains(e.target) || toggle.contains(e.target);
      const open   = !nav.classList.contains('pointer-events-none');
      if (!inside && open) {
        nav.classList.add('opacity-0', '-translate-y-3', 'pointer-events-none');
      }
    });

    /* ---------- 2. Resalta enlace activo (soporta varios IDs) ---------- */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;

          /* Encuentra el primer enlace cuyo data-link incluya este id */
          const match = Array.from(navLinks).find(link =>
            link.dataset.link.split(/[,\s]+/).includes(id)
          );

          if (match) {
            /* Quitar estilo activo a todos */
            navLinks.forEach(l => l.classList.remove('!text-black', 'font-semibold'));

            /* Encender el enlace correspondiente */
            match.classList.add('!text-black', 'font-semibold');
          }
        }
      });
    }, { threshold: 0.55 });

    sections.forEach(sec => observer.observe(sec));

  });
})();
