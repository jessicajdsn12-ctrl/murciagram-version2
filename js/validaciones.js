// Validaciones del navegador (complementarias: la seguridad real la aplica
// Firebase Authentication y las reglas de Firestore).
// Cada función devuelve un texto de error, o '' si el valor es correcto.

export const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
export const PASSWORD_RE = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
export const CP_RE = /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/; // códigos postales de España
export const TELEFONO_RE = /^[6-9]\d{8}$/;
export const EDAD_MINIMA = 14; // edad mínima de consentimiento en España (LOPDGDD, art. 7)

export function errorTexto(valor, nombre, minimo = 2) {
  return valor.trim().length >= minimo
    ? ""
    : `Escribe ${nombre} (mínimo ${minimo} caracteres).`;
}

export function errorEmail(valor) {
  const v = valor.trim();
  if (!v) return "Escribe tu correo electrónico.";
  return EMAIL_RE.test(v) ? "" : "Introduce un correo con formato nombre@dominio.es.";
}

export function errorPassword(valor) {
  if (!valor) return "Escribe una contraseña.";
  return PASSWORD_RE.test(valor)
    ? ""
    : "La contraseña debe tener al menos 8 caracteres, con letras y números.";
}

export function errorCoincide(password, repetida) {
  if (!repetida) return "Repite la contraseña.";
  return password === repetida ? "" : "Las contraseñas no coinciden.";
}

export function errorFecha(valor) {
  if (!valor) return "Indica tu fecha de nacimiento.";
  const nacimiento = new Date(valor + "T00:00:00");
  const hoy = new Date();
  if (Number.isNaN(nacimiento.getTime()) || nacimiento > hoy) {
    return "La fecha de nacimiento no es válida.";
  }
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
  if (edad > 120) return "La fecha de nacimiento no es válida.";
  if (edad < EDAD_MINIMA) return `Debes tener al menos ${EDAD_MINIMA} años para registrarte.`;
  return "";
}

export function errorCP(valor) {
  const v = valor.trim();
  if (!v) return "Escribe tu código postal.";
  return CP_RE.test(v) ? "" : "El código postal debe tener 5 cifras (por ejemplo, 30001).";
}

// El teléfono es opcional: solo se valida si se escribe.
export function errorTelefono(valor) {
  const v = valor.replace(/\s/g, "");
  if (!v) return "";
  return TELEFONO_RE.test(v) ? "" : "Introduce un teléfono de 9 cifras (por ejemplo, 600123456).";
}

// ---- Ayudas de interfaz ----

// Muestra u oculta el error de un campo. Devuelve true si el campo es válido.
export function mostrarError(input, mensaje) {
  const caja = document.getElementById(`${input.id}-error`);
  input.setAttribute("aria-invalid", mensaje ? "true" : "false");
  if (caja) caja.textContent = mensaje;
  return !mensaje;
}

// Aviso general del formulario (tipo: 'error' | 'success'). Texto vacío lo oculta.
export function mostrarAviso(tipo, texto) {
  const aviso = document.getElementById("aviso");
  if (!aviso) return;
  aviso.hidden = !texto;
  aviso.className = `alert alert--${tipo}`;
  aviso.textContent = texto;
}

// Valida al salir del campo y revalida mientras se escribe si ya había error.
export function activarValidacion(reglas) {
  const validar = (id) => mostrarError(document.getElementById(id), reglas[id]());
  for (const id of Object.keys(reglas)) {
    const el = document.getElementById(id);
    el.addEventListener(el.type === "checkbox" ? "change" : "blur", () => validar(id));
    el.addEventListener("input", () => {
      if (el.getAttribute("aria-invalid") === "true") validar(id);
    });
  }
  // Valida todo y devuelve true solo si no hay ningún error.
  return () => Object.keys(reglas).map(validar).every(Boolean);
}
