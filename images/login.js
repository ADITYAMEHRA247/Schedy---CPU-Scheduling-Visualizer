import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
  import { getAuth, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
  import { firebaseConfig } from "../firebase-config.js";


  // Initialize Firebase app and auth
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  auth.languageCode = 'en';

  // Google provider
  const provider = new GoogleAuthProvider();
   document.addEventListener('DOMContentLoaded', function () {
    const googlelogin = document.getElementById("googleButton");
    if (!googlelogin) return;

    googlelogin.addEventListener("click", function () {
      signInWithPopup(auth, provider)
  .then((result) => {
    
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    
    const user = result.user;
    console.log(user);
    window.location.href="../userloged.html"
    
  }).catch((error) => {
   
    const errorCode = error.code;
    const errorMessage = error.message;
  
   
  });
});
    });
  
