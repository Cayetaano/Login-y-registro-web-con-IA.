import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCBX9RvaH-OPRqDDSJQMOeNo1Pd7guDUQM",
  authDomain: "proyectocaye-8b3db.firebaseapp.com",
  projectId: "proyectocaye-8b3db",
  storageBucket: "proyectocaye-8b3db.firebasestorage.app",
  messagingSenderId: "882666733620",
  appId: "1:882666733620:web:9a466903125dea50f5ca61",
  measurementId: "G-N90F6SNNQY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);