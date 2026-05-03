import { auth, db } from "./firebase-init.js";
import {
  doc,
  getDoc,
  updateDoc,
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";


onAuthStateChanged(auth, async (user) => {
  if (!user) return;
  const userRef = doc(db, "users_investment", user.uid);
  const userSnap = await getDoc(userRef);
  if (userSnap.exists()) {
    const data = userSnap.data();
    document.getElementById("profile-name").value = data.name || "";
    document.getElementById("profile-phone").value = data.phone || "";
  }

  document
    .getElementById("profile-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("profile-name");
      const phoneInput = document.getElementById("profile-phone");
      const spinner = document.getElementById("profile-spinner");

      spinner.classList.remove("hidden");

      const updates = {};
      if (nameInput.value.trim() !== "") updates.name = nameInput.value.trim();
      if (phoneInput.value.trim() !== "")
        updates.phone = phoneInput.value.trim();

      try {
        if (Object.keys(updates).length > 0) {
          await updateDoc(userRef, updates);
          spinner.textContent = "Profile updated!";
          setTimeout(() => spinner.classList.add("hidden"), 2000);
        } else {
          spinner.textContent = "Nothing to update.";
          setTimeout(() => spinner.classList.add("hidden"), 2000);
        }
      } catch (error) {
        console.error("Update failed:", error);
        spinner.textContent = "Failed to update.";
        setTimeout(() => spinner.classList.add("hidden"), 2000);
      }
    });
});
