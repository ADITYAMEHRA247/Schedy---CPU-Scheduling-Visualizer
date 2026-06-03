import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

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

document.getElementById("signupButton").addEventListener("click", async () => {
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!username || !email || !password || !confirmPassword) {
    Swal.fire("Missing Info", "Please fill all fields.", "warning");
    return;
  }

  if (!email.endsWith("@gmail.com")) {
    Swal.fire("Invalid Email", "Only Gmail addresses are allowed.", "error");
    return;
  }

  if (password !== confirmPassword) {
    Swal.fire("Password Mismatch", "Passwords do not match.", "error");
    return;
  }

  if (password.length < 6) {
    Swal.fire("Weak Password", "Password must be at least 6 characters long.", "error");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      username,
      email,
      createdAt: new Date().toISOString(),
      method: "email"
    });

    fireConfetti();

    await Swal.fire({
      icon: "success",
      title: `Welcome ${username}`,
      text: "Your account has been created successfully.",
      background: "#0f172a",
      color: "#f8fafc",
      showConfirmButton: false,
      timer: 1800,
      timerProgressBar: true
    });

    window.location.href = "finalschedy1.html";
  } catch (error) {
    Swal.fire("Signup Failed", error.message, "error");
  }
});
