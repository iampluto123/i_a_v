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

      document.getElementById("user-investment").textContent =
        data.active_investments || 0;

      const recentActivity = (data.recent_activity || [])
        .slice() 
        .sort((a, b) => {
          const t1 = a.timestamp?.toDate?.() || new Date(a.timestamp);
          const t2 = b.timestamp?.toDate?.() || new Date(b.timestamp);
          return t2 - t1;
        });

      const container = document.getElementById("recent-activity");
      container.innerHTML = "";

      if (recentActivity.length === 0) {
        container.innerHTML = `
          <div class="text-center text-gray-400 py-8">
            <i class="fas fa-clock text-2xl mb-2"></i>
            <p>No recent activity</p>
          </div>
        `;
      } else {
        recentActivity.forEach((activity) => {
          const { type, amount, timestamp } = activity;
          const isPositive = type.toLowerCase() === "deposit";
          const timeStr = new Date(
            timestamp?.toDate?.() || timestamp
          ).toLocaleString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
            month: "short",
            day: "numeric",
            year: "numeric",
          });
          container.innerHTML += `
            <div class="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 ${
                  isPositive ? "bg-green-500" : "bg-red-500"
                } rounded-full flex items-center justify-center">
                  <i class="fas ${
                    isPositive ? "fa-plus" : "fa-minus"
                  } text-white text-xs"></i>
                </div>
                <div>
                  <div class="text-sm font-medium">${type}</div>
                  <div class="text-xs text-gray-400">${timeStr}</div>
                </div>
              </div>
              <div class="text-sm font-medium ${
                isPositive ? "text-green-400" : "text-red-400"
              }">
                ${isPositive ? "+" : "-"}${amount}
              </div>
            </div>
          `;
        });
      }
    }
  } catch (err) {
   }
}

onAuthStateChanged(auth, (user) => {
  if (user) {
    loadUserData(user.uid);
  }
});
