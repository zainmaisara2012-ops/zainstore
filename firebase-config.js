import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBzy77sbD6CwtXq8EklZiiWtARgGDSNNYE",
  authDomain: "zainstore-e6da7.firebaseapp.com",
  projectId: "zainstore-e6da7",
  storageBucket: "zainstore-e6da7.firebasestorage.app",
  messagingSenderId: "1086915468736",
  appId: "1:1086915468736:web:7c609e3f3cdf2453f9fc25"
};

// ضع هنا الـ UID لحساب الإدارة (تجده في Authentication ← Users)
export const ADMIN_UID = "PWUTLFWfcYMzybZeJAVnx6qiCFh1";

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
