import { auth, db } from "./firebase-config.js";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { 
  doc, 
  setDoc, 
  collection, 
  addDoc, 
  serverTimestamp 
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Expresión regular estándar para validar correo electrónico
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// 1. Funcionalidad Mostrar / Ocultar Contraseña
document.querySelectorAll(".toggle-password").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    btn.setAttribute("aria-label", isPassword ? "Ocultar contraseña" : "Mostrar contraseña");
  });
});

// Utilidades de validación visual
function setError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorSpan = document.getElementById(errorId);
  if (input) input.classList.add("input-error");
  if (errorSpan) errorSpan.textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".input-error").forEach((el) => el.classList.remove("input-error"));
  document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));
  const banner = document.getElementById("form-feedback");
  if (banner) banner.hidden = true;
}

function showBanner(message, type) {
  const banner = document.getElementById("form-feedback");
  banner.textContent = message;
  banner.className = `feedback-banner ${type}`;
  banner.hidden = false;
}

// 2. Lógica del Formulario de Registro
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors();
    let isValid = true;

    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const fechaNacimiento = document.getElementById("fechaNacimiento").value;
    const telefono = document.getElementById("telefono").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const rgpd = document.getElementById("rgpd").checked;

    if (!nombre) { setError("nombre", "error-nombre", "El nombre es obligatorio."); isValid = false; }
    if (!apellidos) { setError("apellidos", "error-apellidos", "Los apellidos son obligatorios."); isValid = false; }
    if (!EMAIL_REGEX.test(email)) { setError("email", "error-email", "Introduce un correo electrónico válido."); isValid = false; }
    if (password.length < 6) { setError("password", "error-password", "La contraseña debe tener al menos 6 caracteres."); isValid = false; }
    if (password !== confirmPassword) { setError("confirmPassword", "error-confirmPassword", "Las contraseñas no coinciden."); isValid = false; }
    if (!fechaNacimiento) { setError("fechaNacimiento", "error-fechaNacimiento", "Selecciona tu fecha de nacimiento."); isValid = false; }
    if (!direccion) { setError("direccion", "error-direccion", "La dirección postal es obligatoria."); isValid = false; }
    if (!rgpd) { setError(null, "error-rgpd", "Debes aceptar la política de privacidad."); isValid = false; }

    if (!isValid) return;

    const submitBtn = document.getElementById("submitBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Creando cuenta...";

    try {
      // Crear usuario en Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      // Guardar datos adicionales en Firestore (NUNCA la contraseña)
      await setDoc(doc(db, "usuarios", uid), {
        nombre,
        apellidos,
        email,
        fechaNacimiento,
        telefono,
        direccion,
        aceptoRGPD: true,
        fechaRegistro: serverTimestamp()
      });

      showBanner("¡Registro completado con éxito! Redirigiendo al login...", "success");
      setTimeout(() => { window.location.href = "login.html"; }, 1800);
    } catch (error) {
      const msg = error.code === "auth/email-already-in-use" 
        ? "Este correo electrónico ya está registrado." 
        : "Error al registrar usuario: " + error.message;
      showBanner(msg, "error");
      submitBtn.disabled = false;
      submitBtn.textContent = "Registrarse";
    }
  });
}

// 3. Lógica del Formulario de Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors();
    let isValid = true;

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!EMAIL_REGEX.test(email)) { setError("loginEmail", "error-loginEmail", "Formato de correo inválido."); isValid = false; }
    if (!password) { setError("loginPassword", "error-loginPassword", "Introduce tu contraseña."); isValid = false; }

    if (!isValid) return;

    const loginBtn = document.getElementById("loginBtn");
    loginBtn.disabled = true;
    loginBtn.textContent = "Verificando...";

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Registrar fecha y hora de acceso en Firestore
      await addDoc(collection(db, "historial_accesos"), {
        uid: user.uid,
        email: user.email,
        fechaAcceso: serverTimestamp(),
        navegador: navigator.userAgent
      });

      showBanner("¡Bienvenido! Acceso registrado correctamente.", "success");
      setTimeout(() => { window.location.href = "index.html"; }, 1200);
    } catch (error) {
      showBanner("Credenciales incorrectas. Revisa tu correo y contraseña.", "error");
      loginBtn.disabled = false;
      loginBtn.textContent = "Entrar";
    }
  });
}