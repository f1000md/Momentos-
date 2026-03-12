import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDpJYqMqIZEO9ZxAshCFOpB7Y323AuAk2E",
  authDomain: "momentos-nene.firebaseapp.com",
  projectId: "momentos-nene",
  storageBucket: "momentos-nene.firebasestorage.app",
  messagingSenderId: "110804531159",
  appId: "1:110804531159:web:3ab1f40447e6a43720bd92",
  measurementId: "G-C5VSRYRYB9"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);