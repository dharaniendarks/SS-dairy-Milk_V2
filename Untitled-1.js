import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-uth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAVlCXQ8qvPGITLElUaes_5pagzAc8OlWI",
    authDomain: "ss-dairy-milk.firebaseapp.com",
    projectId: "ss-dairy-milk",
    storageBucket: "ss-dairy-milk.firebasestorage.app",
    messagingSenderId: "533258080379",
    appId: "1:533258080379:web:df8e5243b1ae8d4d5ed2de",
    measurementId: "G-SD6W6K6042"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
//   const analytics = getAnalytics(app);
  const auth = getAuth(app);


const username = document.getElementById('Name').value;
const email = document.getElementById('email').value;
const phone_number = document.getElementById('mobile').value;
const password = document.getElementById('password').value;
const subreg = document.getElementById('subreg');

subreg.addEventListener("click", function(event){

    event.preventDefault();
    alert("Open");
})
