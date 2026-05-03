import { auth, db } from "./firebase-init.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import {
  doc,
  getDoc,
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";

async function loadTransactionData() {
  onAuthStateChanged(auth, async (user) => {
    if (!user) return;

    try {
      const userRef = doc(db, "users_investment", user.uid);
      const docSnap = await getDoc(userRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        const transactions = (data.recent_transactions || []).slice();

        transactions.sort((a, b) => {
          const t1 = new Date(a.date);
          const t2 = new Date(b.date);
          return t2 - t1;
        });

        document.getElementById("total-transactions").textContent =
          data.total_transactions || 0;

        document.getElementById("total-volume").textContent =
        data.total_transactions || 0;

        populateTransactionTable(transactions);
      }
    } catch (err) {
      console.error("Error loading transaction data:", err);
    }
  });
}

function populateTransactionTable(transactions) {
  const tableBody = document.getElementById("transaction-table");
  tableBody.innerHTML = "";

  if (!transactions.length) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-gray-500 py-8">
          <i class="fas fa-clock text-2xl mb-2"></i>
          <p>No transactions available</p>
        </td>
      </tr>
    `;
    return;
  }

  transactions.forEach((transaction) => {
    const row = document.createElement("tr");
    row.className =
      "transaction-row border-b border-gray-700 hover:bg-gray-750";

    const statusClass = `status-${transaction.status?.toLowerCase?.() || "unknown"}`;
    const amountClass =
      transaction.amount >= 0 ? "profit-positive" : "profit-negative";
    const typeIcon = getTypeIcon(transaction.type);

    row.innerHTML = `
      <td class="py-4 px-4">
        <div class="text-sm">
          <div class="text-white">${formatDate(transaction.date)}</div>
          <div class="text-gray-400">${formatTime(transaction.date)}</div>
        </div>
      </td>
      <td class="py-4 px-4">
        <div class="flex items-center space-x-2">
          <i class="${typeIcon} text-blue-400"></i>
          <span class="text-white">${transaction.type}</span>
        </div>
      </td>
     
      <td class="py-4 px-4">
        <span class="font-medium ${amountClass}">
          ${transaction.amount >= 0 ? "+$" : "-$"}${formatAmount(transaction.amount)}
        </span>
      </td>
      <td class="py-4 px-4">
        <span class="status-badge ${statusClass}">${transaction.status}</span>
      </td>
      <td class="py-4 px-4">
        <div class="text-sm">
          <div class="text-gray-400 font-mono">${transaction.id}</div>
          <button class="text-blue-400 hover:text-blue-300 text-xs mt-1" onclick="navigator.clipboard.writeText('${transaction.id}')">
            <i class="fas fa-copy mr-1"></i>Copy
          </button>
        </div>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

function getTypeIcon(type) {
  const icons = {
    Deposit: "fas fa-plus-circle",
    Withdrawal: "fas fa-minus-circle",
    Trade: "fas fa-exchange-alt",
    Transfer: "fas fa-arrow-right",
  };
  return icons[type] || "fas fa-circle";
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(dateString) {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function formatAmount(amount) {
  if (typeof amount === "string") return amount;
  return Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

loadTransactionData();
