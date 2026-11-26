import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAts6aDUXHdnH7nFdedXw43xO58FtIgqG8",
  authDomain: "smart-parking-system-9f977.firebaseapp.com",
  projectId: "smart-parking-system-9f977",
  storageBucket: "smart-parking-system-9f977.firebasestorage.app",
  messagingSenderId: "244609567836",
  appId: "1:244609567836:web:b4d32aa862febedee7ea99"
};

// Firebase 
const app = initializeApp(firebaseConfig);

// Auth  Firestore 
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;