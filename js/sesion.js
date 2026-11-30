// Actualiza el icono de usuario de la cabecera según haya sesión o no.
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { auth } from "./firebase-config.js";

const acceso = document.getElementById("acceso");
const nombre = document.getElementById("usuario-nombre");
const salir = document.getElementById("logout");

onAuthStateChanged(auth, (usuario) => {
  const conSesion = Boolean(usuario);
  acceso.hidden = conSesion;
  salir.hidden = !conSesion;
  nombre.hidden = !conSesion;
  nombre.textContent = conSesion ? `Hola, ${usuario.displayName || usuario.email}` : "";
});

salir.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "index.html";
});
