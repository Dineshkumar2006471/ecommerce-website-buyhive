// frontend/js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBp8hxWzGdUAaf8faVDJgNZqRHhu34dcK8",
  authDomain: "ecommerce-bd1bd.firebaseapp.com",
  databaseURL: "https://ecommerce-bd1bd-default-rtdb.firebaseio.com",
  projectId: "ecommerce-bd1bd",
  storageBucket: "ecommerce-bd1bd.appspot.com",
  messagingSenderId: "692840231531",
  appId: "1:692840231531:web:53a7d5cb814312a69eb72e",
  measurementId: "G-GDT2MWGXFQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ Exports
export const auth = getAuth(app);
export const db = getFirestore(app);
export { serverTimestamp }; // 🔥 added this
