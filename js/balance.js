import { auth, db } from "./firebase-init.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import {
  doc,
  getDoc,
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";

async function loadUserData(uid) {
  try {
    const userDoc = await getDoc(doc(db, "users_investment", uid));
    if (userDoc.exists()) {
      const data = userDoc.data();

      document.getElementById("user-balance").textContent = `$${parseFloat(
        data.balance || 0
      ).toLocaleString()}`;
    }
  } catch (err) {
   }
}

onAuthStateChanged(auth, (user) => {
  if (user) {
    loadUserData(user.uid);
  }
});
