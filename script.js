// Get elements for DOM

const totalBalance = document.getElementById("total-balance");
const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");

// Form Elements
const entryForm = document.getElementById("entry-form");
const btnElement = document.querySelector(".add-btn");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const date = document.getElementById("date");
const category = document.getElementById("category");
const transactionList = document.getElementById("transaction-list");
const emptyState = document.getElementById("empty-state");
const filterElement = document.getElementById("filter");
// Transaction  Array

let activeCurrency = "CAD";
let exchangeRate = 1;
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Event Listener

// Form validation

const formValidation = () => {
  const descriptionValue = description.value.trim();
  const amountValue = Number(amount.value);
  if (
    descriptionValue === "" ||
    !isNaN(descriptionValue) ||
    descriptionValue.length <= 2
  ) {
    return false;
  }

  if (isNaN(amountValue) || amountValue === "") {
    return false;
  }

  if (category.value === "Choose a category") {
    return false;
  }

  return true;
};

// Income and Expense form

const submitForm = () => {
  entryForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const isValid = formValidation();

    if (isValid) {
      const type = document.querySelector('input[name="type"]:checked');

      const transaction = {
        id: crypto.randomUUID(),
        description: description.value,
        amount: Number(amount.value),
        date: date.value,
        category: category.value,
        type: type.value,
      };

      transactions.push(transaction);
      saveTransaction();
      renderTransactions();
      calculateTotals();
      entryForm.reset();
    }
  });
};
submitForm();

// Transaction List

filterElement.addEventListener("change", () => {
  renderTransactions();
});

function renderTransactions() {
  transactionList.innerHTML = "";

  let filteredTransaction;

  if (filterElement.value === "all") {
    filteredTransaction = transactions;
  } else {
    filteredTransaction = transactions.filter(
      (transaction) => transaction.type === filterElement.value,
    );
  }

  filteredTransaction.forEach((transaction) => {
    const div = document.createElement("div");
    div.classList.add("transaction", transaction.type);
    transactionList.appendChild(div);

    const transactionInfo = document.createElement("div");
    transactionInfo.classList.add("transaction-info");
    div.appendChild(transactionInfo);

    const h3 = document.createElement("h3");
    h3.classList.add("h3");
    h3.textContent = transaction.description;

    const p = document.createElement("p");
    p.classList.add("p");
    p.textContent = `${transaction.category} · ${transaction.date}`;

    transactionInfo.appendChild(h3);
    transactionInfo.appendChild(p);

    const transactionAction = document.createElement("div");
    transactionAction.classList.add("transaction-actions");
    div.appendChild(transactionAction);

    const amount = document.createElement("span");
    amount.classList.add("transaction-amount");
    amount.textContent =
      transaction.type === "expense"
        ? formatCurrency(-transaction.amount)
        : formatCurrency(transaction.amount);
    transactionAction.appendChild(amount);

    const delButton = document.createElement("button");
    delButton.classList.add("delete-btn");
    delButton.textContent = "Delete";
    delButton.addEventListener("click", () => {
      deleteTransaction(transaction.id);
    });

    transactionAction.appendChild(delButton);
  });
  emptyState.hidden = filteredTransaction.length > 0;
}

// Calculate Total Income, Expense and Balance
const calculateTotals = () => {
  const income = transactions.reduce((acc, transaction) => {
    if (transaction.type === "income") {
      return acc + transaction.amount;
    }
    return acc;
  }, 0);

  const expense = transactions.reduce((acc, transaction) => {
    if (transaction.type === "expense") {
      return acc + transaction.amount;
    }
    return acc;
  }, 0);

  totalExpense.textContent = formatCurrency(expense);
  totalIncome.textContent = formatCurrency(income);
  totalBalance.textContent = formatCurrency(income - expense);
};

// Implementing Delete Button

const deleteTransaction = (id) => {
  transactions = transactions.filter((transaction) => transaction.id !== id);
  saveTransaction();
  renderTransactions();
  calculateTotals();
};

// Saving Transactions

const saveTransaction = () => {
  const data = JSON.stringify(transactions);
  localStorage.setItem("transactions", data);
};

// Currency Changer

const currencyEl = document.getElementById("currency");

currencyEl.addEventListener("change", async () => {
  currencyEl.disabled = true;

  try {
    if (currencyEl.value === "USD") {
      exchangeRate = await getExchangeRate();
    } else if (currencyEl.value === "CAD") {
      exchangeRate = 1;
    }
    activeCurrency = currencyEl.value;
  } catch (error) {
    console.log(error);

    activeCurrency = "CAD";

    exchangeRate = 1;
    alert("Conversion failed");
  } finally {
    renderTransactions();
    calculateTotals();
    currencyEl.disabled = false;
  }
});

async function getExchangeRate() {
  const response = await fetch("https://api.frankfurter.dev/v2/rate/CAD/USD");
  if (!response.ok) {
    throw new Error("Failed to retrieve exchange rate");
  }
  const data = await response.json();
  if (!Number.isFinite(data.rate) || data.rate <= 0) {
    throw new Error("Invalid exchange rate");
  }
  return data.rate;
}

const formatCurrency = (amount) => {
  const convertedAmount = amount * exchangeRate;

  const formatter = new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: activeCurrency,
  });

  return formatter.format(convertedAmount);
};

renderTransactions();
calculateTotals();
