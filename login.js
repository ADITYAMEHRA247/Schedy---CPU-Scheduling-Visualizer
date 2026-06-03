import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

function fireConfetti() {
  if (typeof confetti !== "function") return;

  const duration = 1600;
  const end = Date.now() + duration;

  (function frame() {
    confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 } });
    confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 } });

    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

async function showSuccess(title, text) {
  fireConfetti();

  await Swal.fire({
    icon: "success",
    title,
    text,
    background: "#0f172a",
    color: "#f8fafc",
    showConfirmButton: false,
    timer: 1800,
    timerProgressBar: true
  });
}

document.getElementById("loginButton").addEventListener("click", async () => {
  const email = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    Swal.fire("Missing Info", "Please enter both email and password.", "warning");
    return;
  }

  if (!email.endsWith("@gmail.com")) {
    Swal.fire("Invalid Email", "Only Gmail addresses are allowed.", "error");
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    await showSuccess("Welcome Back", userCredential.user.email);
    window.location.href = "main1.html";
  } catch (error) {
    const code = error.code;

    if (code === "auth/user-not-found") {
      Swal.fire("User Not Found", "No account found with this email.", "error");
    } else if (code === "auth/wrong-password") {
      Swal.fire("Wrong Password", "Please check your password.", "error");
    } else if (code === "auth/invalid-email") {
      Swal.fire("Invalid Email", "Please enter a valid Gmail address.", "warning");
    } else {
      Swal.fire("Login Failed", error.message, "error");
    }
  }
});

const googleButton = document.getElementById("googleButton");

if (googleButton) {
  googleButton.addEventListener("click", async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      await showSuccess("Logged in with Google", result.user.email);
      window.location.href = "main1.html";
    } catch (error) {
      Swal.fire("Google Login Failed", error.message, "error");
    }
  });
}
