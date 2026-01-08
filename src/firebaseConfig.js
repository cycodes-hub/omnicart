import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // 👈 ADD THIS

const firebaseConfig = {
  apiKey: "AIzaSyC6oHZLWaeaV1BGkqwVZVfxGRoXIxu3LpA",
  authDomain: "ecommerce-b00e2.firebaseapp.com",
  projectId: "ecommerce-b00e2",
  storageBucket: "ecommerce-b00e2.appspot.com",   // ✅ IMPORTANT FIX
  messagingSenderId: "585746113724",
  appId: "1:585746113724:web:0d1a72d5a86b61b7049cb9",
  measurementId: "G-JFFG6C5508"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); // 👈 ADD THIS

export default app;
