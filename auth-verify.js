// ================= FIREBASE =================
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

// ================= CONFIG =================
const firebaseConfig = {
  apiKey: "AIzaSyAVlCXQ8qvPGITLElUaes_5pagzAc8OlWI",
  authDomain: "ss-dairy-milk.firebaseapp.com",
  projectId: "ss-dairy-milk",
  storageBucket: "ss-dairy-milk.appspot.com",
  messagingSenderId: "533258080379",
  appId: "1:533258080379:web:df8e5243b1ae8d4d5ed2de"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ================= OTP =================
let generatedOTP = null;
let emailjsLoaded = false;

async function loadEmailJS() {
  if (emailjsLoaded) return;

  await new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js";
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });

  emailjs.init("eCKcMlL5b-evKTsGd");
  emailjsLoaded = true;
}

// ================= SEND OTP =================
document.getElementById("sendOtpBtn")?.addEventListener("click", async (event) => {

  const email = document.getElementById("reg-email").value.trim();
  if (!email) return alert("Enter email");

  const btn = event.target;
  btn.disabled = true;
  btn.textContent = "Sending OTP...";

  try {
    await loadEmailJS();

    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

    await emailjs.send("service_bv79wtk", "template_om73t3a", {
      to_email: email,
      otp: generatedOTP
    });

    alert("OTP sent to your email");

  } catch (err) {
    alert("Failed to send OTP");
  }

  btn.disabled = false;
  btn.textContent = "Send OTP";
});

// ================= REGISTER =================
document.getElementById("verifyOtpBtn")?.addEventListener("click", async () => {

  const otp = document.getElementById("email-otp").value.trim();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value;

  if (!otp || !name || !email || !password)
    return alert("Fill all fields");

  if (otp !== generatedOTP)
    return alert("Invalid OTP");

  try {

    const cred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", cred.user.uid), {
      Name: name,
      Email: email,
      Role: "User",   // default role
      createdAt: new Date()
    });

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userRole", "User");
    localStorage.setItem("userName", name);

    window.location.href = "index.html";

  } catch (e) {
    alert(e.message);
  }
});

// ================= LOGIN WITH AUTO USER FIX =================
document.getElementById("login-btn")?.addEventListener("click", async () => {

  const email = document.getElementById("loginUser").value.trim();
  const password = document.getElementById("loginpassword").value;

  if (!email || !password)
    return alert("Enter email and password");

  try {

    const cred = await signInWithEmailAndPassword(auth, email, password);
    const user = cred.user;

    let userDoc = await getDoc(doc(db, "users", user.uid));

    // 🔥 IF USER RECORD DOES NOT EXIST → CREATE IT
    if (!userDoc.exists()) {

      await setDoc(doc(db, "users", user.uid), {
        Name: user.email,
        Email: user.email,
        Role: "User",
        createdAt: new Date()
      });

      userDoc = await getDoc(doc(db, "users", user.uid));
    }

    const userData = userDoc.data();
    const role = userData.Role || "User";

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userRole", role);
    localStorage.setItem("userName", userData.Name);

    if (role === "Admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "index.html";
    }

  } catch (e) {
    alert("Login Failed: " + e.message);
  }
});

// ================= SESSION RESTORE =================
onAuthStateChanged(auth, async (user) => {

  if (!user) return;

  const userDoc = await getDoc(doc(db, "users", user.uid));
  if (!userDoc.exists()) return;

  const role = userDoc.data().Role;

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("userRole", role);
});
