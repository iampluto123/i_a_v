import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { auth, db } from "./firebase-init.js";
import {
  doc,
  setDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";

const authModal = document.getElementById("auth-modal-overlay");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const forgotForm = document.getElementById("forgot-form");
const showLoginBtn = document.getElementById("show-login");
const showSignupBtn = document.getElementById("show-signup");
const showForgotBtn = document.getElementById("show-forgot-form");
const authTabs = document.querySelectorAll(".auth-tab");
const messageBox = document.getElementById("auth-message");
const spinner = document.getElementById("auth-spinner");

function getFriendlyErrorMessage(error) {
  switch (error.code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-disabled":
      return "This account has been disabled. Contact support for help.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/wrong-password":
      return "Incorrect password. Try again.";
    case "auth/email-already-in-use":
      return "This email is already registered.";
    case "auth/weak-password":
      return "Password is too weak. Use at least 6 characters.";
    case "auth/missing-password":
      return "Please enter your password.";
    case "auth/missing-email":
      return "Please enter your email.";
    case "auth/operation-not-allowed":
      return "Email/password sign-in is not enabled. Contact support.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    case "auth/network-request-failed":
      return "Network error. Check your connection.";
    default:
      return "Something went wrong. Please try again.";
  }
}

function showForm(formToShow) {
  [loginForm, signupForm, forgotForm].forEach((f) => f.classList.add("hidden"));
  formToShow.classList.remove("hidden");
  messageBox.textContent = "";
  spinner.classList.add("hidden");
}

function setActiveTab(activeTab) {
  authTabs.forEach((tab) => {
    tab.classList.remove("border-brand-orange", "text-white");
    tab.classList.add("text-gray-400", "border-transparent");
  });
  activeTab.classList.add("border-brand-orange", "text-white");
  activeTab.classList.remove("text-gray-400", "border-transparent");
}

function startLoading() {
  spinner.classList.remove("hidden");
  messageBox.textContent = "";
}

function stopLoading() {
  spinner.classList.add("hidden");
}

showLoginBtn.addEventListener("click", () => {
  showForm(loginForm);
  setActiveTab(showLoginBtn);
});

showSignupBtn.addEventListener("click", () => {
  showForm(signupForm);
  setActiveTab(showSignupBtn);
});

showForgotBtn.addEventListener("click", () => {
  showForm(forgotForm);
  authTabs.forEach((tab) => {
    tab.classList.remove("border-brand-orange", "text-white");
    tab.classList.add("text-gray-400", "border-transparent");
  });
});

document.querySelectorAll("button[data-auth]").forEach((btn) => {
  btn.addEventListener("click", () => {
    authModal.classList.remove("hidden");
    showForm(loginForm);
    setActiveTab(showLoginBtn);
  });
});

document.getElementById("close-auth-modal").addEventListener("click", () => {
  authModal.classList.add("hidden");
});

loginForm.onsubmit = async (e) => {
  e.preventDefault();
  startLoading();
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();

  try {
    await signInWithEmailAndPassword(auth, email, password);
    messageBox.textContent = "Login successful!";
    messageBox.className = "text-green-500 text-sm text-center mt-4";
    authModal.classList.add("hidden");
    window.location.href = "dashboard.html";
  } catch (err) {
    messageBox.textContent = getFriendlyErrorMessage(err);
    messageBox.className = "text-red-500 text-sm text-center mt-4";
  } finally {
    stopLoading();
  }
};

signupForm.onsubmit = async (e) => {
  e.preventDefault();
  startLoading();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value.trim();
  const phone = document.getElementById("signup-phone").value.trim();

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    const userRef = doc(db, "users_investment", userCred.user.uid);

    await setDoc(userRef, {
      name,
      email,
      phone,
      
      createdAt: serverTimestamp(),
      balance: "0.00",
      active_investments: 0,
      total_transactions: 0,
      recent_activity: [],
      recent_transactions: [],
    });

    messageBox.textContent = "Account created successfully!";
    messageBox.className = "text-green-500 text-sm text-center mt-4";
    authModal.classList.add("hidden");
    window.location.href = "dashboard.html";
  } catch (err) {
    messageBox.textContent = getFriendlyErrorMessage(err);
    messageBox.className = "text-red-500 text-sm text-center mt-4";
  } finally {
    stopLoading();
  }
};

forgotForm.onsubmit = async (e) => {
  e.preventDefault();
  startLoading();
  const email = document.getElementById("forgot-email").value.trim();

  try {
    await sendPasswordResetEmail(auth, email);
    messageBox.textContent = "Password reset email sent!";
    messageBox.className = "text-green-500 text-sm text-center mt-4";
  } catch (err) {
    messageBox.textContent = getFriendlyErrorMessage(err);
    messageBox.className = "text-red-500 text-sm text-center mt-4";
  } finally {
    stopLoading();
  }
};
