// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js"

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDlO-XhUuitM6QN6cpam3SkeqpGcktFbWw",
    authDomain: "fir-app-tuto-d20d5.firebaseapp.com",
    projectId: "fir-app-tuto-d20d5",
    storageBucket: "fir-app-tuto-d20d5.firebasestorage.app",
    messagingSenderId: "754290122904",
    appId: "1:754290122904:web:d543ae6297e15f9f0930ed"
  };

  // Initialize Firebase
  export const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app)