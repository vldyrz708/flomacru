document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formContacto');
  const successMsg = document.getElementById('formSuccess');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nombre = form.nombre.value.trim();
    const correo = form.correo.value.trim();
    const telefono = form.telefono.value.trim();
    const acerca = form.acerca.value.trim();
    const mensaje = form.mensaje.value.trim();

    if (!nombre || !correo || !telefono || !acerca || !mensaje) {
      alert('Por favor, complete todos los campos.');
      return;
    }

    // Simulación de envío exitoso
    successMsg.classList.remove('hidden');
    form.reset();

    // Oculta el mensaje después de unos segundos
    setTimeout(() => {
      successMsg.classList.add('hidden');
    }, 3000);
  });
});