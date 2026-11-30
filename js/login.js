import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  collection,
  addDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth, db, mensajeError } from "./firebase-config.js";
import { activarValidacion, mostrarAviso, errorEmail } from "./validaciones.js";

const $ = (id) => document.getElementById(id);
const form = $("form-login");
const boton = form.querySelector('[type="submit"]');

// Mensaje tras completar el registro (login.html?registro=ok).
if (new URLSearchParams(window.location.search).get("registro") === "ok") {
  mostrarAviso("success", "Cuenta creada correctamente. Ya puedes iniciar sesión.");
}

const validarTodo = activarValidacion({
  email: () => errorEmail($("email").value),
  password: () => ($("password").value ? "" : "Escribe tu contraseña."),
});

form.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  mostrarAviso("error", "");

  if (!validarTodo()) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  boton.disabled = true;
  boton.textContent = "Entrando…";

  try {
    const { user } = await signInWithEmailAndPassword(
      auth,
      $("email").value.trim().toLowerCase(),
      $("password").value
    );

    // Registro del acceso: fecha y hora puestas por el servidor de Firebase.
    try {
      await addDoc(collection(db, "usuarios", user.uid, "accesos"), {
        fecha: serverTimestamp(),
      });
    } catch (errorAcceso) {
      console.warn("No se pudo registrar el acceso:", errorAcceso);
    }

    window.location.href = "index.html";
  } catch (error) {
    mostrarAviso("error", mensajeError(error));
    boton.disabled = false;
    boton.textContent = "Iniciar sesión";
  }
});
