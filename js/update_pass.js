import { auth } from "./firebase-init.js";
import {
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";

const passwordForm = document.getElementById("password-form");
const msgBox = document.getElementById("password-message");

passwordForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const currentPassword = document
    .getElementById("current-password")
    .value.trim();
  const newPassword = document.getElementById("new-password").value.trim();
  const confirmPassword = document
    .getElementById("confirm-password")
    .value.trim();

  msgBox.classList.remove("hidden");
  msgBox.className = "text-sm text-center text-gray-400";
  msgBox.textContent = "Updating...";

  if (!currentPassword || !newPassword || !confirmPassword) {
    msgBox.textContent = "Please fill in all fields.";
    msgBox.className = "text-sm text-center text-red-500";
    return;
  }

  if (newPassword !== confirmPassword) {
    msgBox.textContent = "New passwords do not match.";
    msgBox.className = "text-sm text-center text-red-500";
    return;
  }

  try {
    const user = auth.currentUser;
    const credential = EmailAuthProvider.credential(
      user.email,
      currentPassword
    );

    await reauthenticateWithCredential(user, credential);

    await updatePassword(user, newPassword);

    msgBox.textContent = "Password updated successfully!";
    msgBox.className = "text-sm text-center text-green-500";
  } catch (error) {
    console.error("Password update failed:", error);
    msgBox.textContent = error.message || "Failed to update password.";
    msgBox.className = "text-sm text-center text-red-500";
  }
});
