// Inicialización de Firebase (SDK modular v10 desde CDN de Google).
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBGjzabH1ZV0GqE13LPnQAoaPxh5vxuCu0",
  authDomain: "murciagram.firebaseapp.com",
  projectId: "murciagram",
  storageBucket: "murciagram.firebasestorage.app",
  messagingSenderId: "89838678431",
  appId: "1:89838678431:web:2889f054c95fb6dd110daa",
  measurementId: "G-WTGL7RS7ND",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Traduce los códigos de error de Firebase a mensajes comprensibles.
export function mensajeError(err) {
  switch (err && err.code) {
    case "auth/email-already-in-use":
      return "Ya existe una cuenta con ese correo electrónico.";
    case "auth/invalid-email":
      return "El correo electrónico no tiene un formato válido.";
    case "auth/weak-password":
      return "La contraseña es demasiado débil. Usa al menos 8 caracteres con letras y números.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Correo o contraseña incorrectos.";
    case "auth/user-disabled":
      return "Esta cuenta ha sido deshabilitada.";
    case "auth/too-many-requests":
      return "Demasiados intentos fallidos. Espera unos minutos e inténtalo de nuevo.";
    case "auth/network-request-failed":
      return "Sin conexión. Comprueba tu red e inténtalo de nuevo.";
    case "permission-denied":
    case "firestore/permission-denied":
      return "No se pudieron guardar tus datos (permiso denegado). Inténtalo de nuevo.";
    default:
      return "Se ha producido un error inesperado. Inténtalo de nuevo más tarde.";
  }
}