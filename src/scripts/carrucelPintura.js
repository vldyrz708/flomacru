/*  Carrusel “Pintura” */
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.getElementById("pinturaCarousel");
  const prevBtn = document.getElementById("pinturaPrev");
  const nextBtn = document.getElementById("pinturaNext");

  if (!carousel || !prevBtn || !nextBtn) return; // seguridad

  /* Calcula el paso: ancho de una tarjeta + gap horizontal */
  const gap = parseInt(getComputedStyle(carousel).gap) || 24; // gap-6 = 24 px
  const cardW = carousel.querySelector("div")?.offsetWidth || 0;
  const step = cardW + gap;

  prevBtn.addEventListener("click", () =>
    carousel.scrollBy({ left: -step, behavior: "smooth" })
  );

  nextBtn.addEventListener("click", () =>
    carousel.scrollBy({ left: step, behavior: "smooth" })
  );
});
