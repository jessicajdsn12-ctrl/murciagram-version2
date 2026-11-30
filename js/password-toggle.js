// Botones para mostrar / ocultar puntualmente la contraseña.
// La contraseña está oculta (type="password") hasta que el usuario pulsa el botón.
document.querySelectorAll("[data-toggle-password]").forEach((boton) => {
  const campo = document.getElementById(boton.dataset.togglePassword);

  boton.addEventListener("click", () => {
    const visible = campo.type === "text";
    campo.type = visible ? "password" : "text";
    boton.setAttribute("aria-pressed", String(!visible));
    boton.setAttribute("aria-label", visible ? "Mostrar contraseña" : "Ocultar contraseña");
  });
});
