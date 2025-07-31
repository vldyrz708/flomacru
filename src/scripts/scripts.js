(() => {
  /* Espera al DOM */
  document.addEventListener('DOMContentLoaded', () => {
    const toggle  = document.getElementById('menuToggle');
    const nav     = document.getElementById('navMenu');

    /* Abre / cierra menú */
    toggle.addEventListener('click', () => {
      nav.classList.toggle('opacity-0');
      nav.classList.toggle('-translate-y-3');
      nav.classList.toggle('pointer-events-none');
    });

    /* Cierra al pulsar un enlace */
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.add('opacity-0', '-translate-y-3', 'pointer-events-none');
      });
    });

    /* Cierra al hacer clic fuera */
    document.addEventListener('click', e => {
      const clickInside = nav.contains(e.target) || toggle.contains(e.target);
      const open = !nav.classList.contains('pointer-events-none');
      if (!clickInside && open) {
        nav.classList.add('opacity-0', '-translate-y-3', 'pointer-events-none');
      }
    });
  });
})();