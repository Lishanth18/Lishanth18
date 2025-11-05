// 🎯 Selecting HTML Elements
const balance = document.getElementById('balance');
const incomeDisplay = document.getElementById('income');
const expenseDisplay = document.getElementById('expense');
const transactionList = document.getElementById('transaction-list');
const form = document.getElementById('transaction-form');
const description = document.getElementById('description');
const amount = document.getElementById('amount');
const type = document.getElementById('type');

// 💾 Array to store transactions
let transactions = [];

// ➕ Add Transaction
form.addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent form from refreshing the page

  // Create a transaction object
  const transaction = {
    id: Date.now(), // unique ID using timestamp
    description: description.value,
    amount: +amount.value, // convert to number
    type: type.value,
  };

  // Add to array
  transactions.push(transaction);

  // Update the UI
  updateUI();

  // Clear input fields
  description.value = '';
  amount.value = '';
});

// 🧮 Function to Update UI
function updateUI() {
  // Clear existing list
  transactionList.innerHTML = '';

  let totalIncome = 0;
  let totalExpense = 0;

  // Loop through each transaction
  transactions.forEach((tx) => {
    const li = document.createElement('li');
    li.classList.add(tx.type);
    li.innerHTML = `
      ${tx.description} <span>₹${tx.amount}</span>
      <button class="delete-btn" onclick="deleteTransaction(${tx.id})">X</button>
    `;

    transactionList.appendChild(li);

    // Calculate totals
    if (tx.type === 'income') {
      totalIncome += tx.amount;
    } else {
      totalExpense += tx.amount;
    }
  });

  // Update summary values
  const totalBalance = totalIncome - totalExpense;
  balance.textContent = `₹${totalBalance.toFixed(2)}`;
  incomeDisplay.textContent = `₹${totalIncome.toFixed(2)}`;
  expenseDisplay.textContent = `₹${totalExpense.toFixed(2)}`;
}

// ❌ Delete Transaction
function deleteTransaction(id) {
  // Remove transaction by filtering out the matching ID
  transactions = transactions.filter((tx) => tx.id !== id);

  // Update the UI again
  updateUI();
}
