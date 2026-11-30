document.querySelectorAll(".btn-like").forEach((boton) => {
  boton.addEventListener("click", () => {
    const activo = boton.getAttribute("aria-pressed") === "true";
    const nuevoEstado = !activo;

    boton.setAttribute("aria-pressed", String(nuevoEstado));

    const tarjeta = boton.closest(".card");
    if (tarjeta) {
      tarjeta.classList.toggle("is-liked", nuevoEstado);
    }
  });
});