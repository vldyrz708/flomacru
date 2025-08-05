
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('corteCarousel');
  const prevBtn  = document.getElementById('prevBtn');
  const nextBtn  = document.getElementById('nextBtn');
  if (!carousel || !prevBtn || !nextBtn) {
    console.warn('Carousel o botones no encontrados');
    return;
  }

  /* Ocultar scrollbar (Chrome/Edge/Safari + Firefox) */
  carousel.style.scrollbarWidth  = 'none';
  carousel.style.msOverflowStyle = 'none';
  carousel.classList.add('no-scrollbar');       // para WebKit

  /* Paso = ancho de tarjeta + gap */
  const calcStep = () => {
    const gap  = parseFloat(getComputedStyle(carousel).gap) || 24;
    const card = carousel.querySelector('div');
    const step = (card?.offsetWidth || 0) + gap;
    return step;
  };

  prevBtn.addEventListener('click', () => {
    console.log('prev click');
    carousel.scrollBy({ left: -calcStep(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    console.log('next click');
    carousel.scrollBy({ left:  calcStep(), behavior: 'smooth' });
  });

  /* Drag-to-scroll opcional (ratón o touch) */
  let isDown = false, startX = 0, startScroll = 0;
  carousel.addEventListener('pointerdown', e => {
    isDown = true;
    carousel.setPointerCapture(e.pointerId);
    startX       = e.pageX;
    startScroll  = carousel.scrollLeft;
  });
  carousel.addEventListener('pointermove', e => {
    if (!isDown) return;
    carousel.scrollLeft = startScroll - (e.pageX - startX);
  });
  ['pointerup','pointerleave','pointercancel'].forEach(ev =>
    carousel.addEventListener(ev, () => isDown = false)
  );

  /* Inyecta CSS WebKit para ocultar scrollbar */
  const style = document.createElement('style');
  style.textContent = `
    #corteCarousel::-webkit-scrollbar,
    .no-scrollbar::-webkit-scrollbar { display:none; }
  `;
  document.head.appendChild(style);
});

