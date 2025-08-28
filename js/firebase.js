// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDc66jDMhwGSzy6hsHrU6QfNUAX0SrUbSQ",
  authDomain: "avengeai-3c2aa.firebaseapp.com",
  projectId: "avengeai-3c2aa",
  storageBucket: "avengeai-3c2aa.appspot.com", // ✅ fix .app → .appspot.com
  messagingSenderId: "896216841533",
  appId: "1:896216841533:web:ed22ceef5a4412830b1954",
  measurementId: "G-60BK2DDMB2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// Export
export { app, auth };

