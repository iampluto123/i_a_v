
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCtEgto5AwPcnuYkeqcBQREY85BgrrEubU",
  authDomain: "sign-c5768.firebaseapp.com",
  projectId: "sign-c5768",
  storageBucket: "sign-c5768.firebasestorage.app",
  messagingSenderId: "706535289595",
  appId: "1:706535289595:web:dd4cae9f5fec98c80ab65e",
  measurementId: "G-4EETKX4J7R"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
