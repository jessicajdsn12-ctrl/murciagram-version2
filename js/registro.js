import {
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  doc,
  setDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth, db, mensajeError } from "./firebase-config.js";
import {
  activarValidacion,
  mostrarAviso,
  errorTexto,
  errorEmail,
  errorFecha,
  errorPassword,
  errorCoincide,
  errorCP,
  errorTelefono,
} from "./validaciones.js";

const $ = (id) => document.getElementById(id);
const form = $("form-registro");
const boton = form.querySelector('[type="submit"]');

const validarTodo = activarValidacion({
  nombre: () => errorTexto($("nombre").value, "tu nombre"),
  apellidos: () => errorTexto($("apellidos").value, "tus apellidos"),
  email: () => errorEmail($("email").value),
  fechaNacimiento: () => errorFecha($("fechaNacimiento").value),
  password: () => errorPassword($("password").value),
  password2: () => errorCoincide($("password").value, $("password2").value),
  direccion: () => errorTexto($("direccion").value, "tu dirección postal", 5),
  codigoPostal: () => errorCP($("codigoPostal").value),
  localidad: () => errorTexto($("localidad").value, "tu localidad"),
  telefono: () => errorTelefono($("telefono").value),
  privacidad: () =>
    $("privacidad").checked ? "" : "Debes aceptar la política de privacidad para registrarte.",
});

// Si se cambia la contraseña, se revalida la repetición.
$("password").addEventListener("input", () => {
  if ($("password2").value) $("password2").dispatchEvent(new Event("blur"));
});

form.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  mostrarAviso("error", "");

  // Evita el envío si hay datos incompletos o incorrectos.
  if (!validarTodo()) {
    mostrarAviso("error", "Revisa los campos marcados en rojo.");
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  boton.disabled = true;
  boton.textContent = "Creando cuenta…";

  const email = $("email").value.trim().toLowerCase();
  let credencial;

  try {
    // 1) Credenciales en Firebase Authentication (la contraseña NO se guarda en Firestore).
    credencial = await createUserWithEmailAndPassword(auth, email, $("password").value);
    await updateProfile(credencial.user, { displayName: $("nombre").value.trim() });

    // 2) Datos adicionales del perfil en Firestore.
    await setDoc(doc(db, "usuarios", credencial.user.uid), {
      nombre: $("nombre").value.trim(),
      apellidos: $("apellidos").value.trim(),
      email,
      fechaNacimiento: $("fechaNacimiento").value,
      direccion: $("direccion").value.trim(),
      codigoPostal: $("codigoPostal").value.trim(),
      localidad: $("localidad").value.trim(),
      telefono: $("telefono").value.replace(/\s/g, ""),
      aceptaPrivacidad: true,
      creadoEn: serverTimestamp(),
    });

    // 3) Se cierra la sesión automática y se lleva al usuario al login.
    await signOut(auth);
    window.location.href = "login.html?registro=ok";
  } catch (error) {
    // Si el perfil no se pudo guardar, se elimina la cuenta para no dejarla a medias.
    if (credencial && credencial.user) {
      try {
        await credencial.user.delete();
      } catch {
        /* la cuenta se podrá reintentar iniciando sesión */
      }
    }
    mostrarAviso("error", mensajeError(error));
    boton.disabled = false;
    boton.textContent = "Crear cuenta";
  }
});
