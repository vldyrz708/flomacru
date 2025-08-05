document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formContacto");
    const mensajeExito = document.getElementById("mensajeExito");
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
  
      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const telefono = document.getElementById("telefono").value.trim();
      const servicio = document.getElementById("servicio").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();
  
      if (!nombre || !correo || !telefono || !servicio || !mensaje) {
        alert("Por favor, completa todos los campos.");
        return;
      }
  
      // Simula envío
      mensajeExito.classList.remove("hidden");
      mensajeExito.classList.add("opacity-100");
  
      // Limpia después de 3 segundos
      setTimeout(() => {
        mensajeExito.classList.add("hidden");
        form.reset();
      }, 3000);
    });
  });