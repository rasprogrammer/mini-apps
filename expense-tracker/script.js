// Get DOM elements
const balanceDisplay = document.getElementById('balance');
const list = document.getElementById('list');
const form = document.getElementById('expense-form');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');

// Sample transactions (Local Storage or initial data)
let transactions = [
    { id: 1, text: 'Groceries', amount: -50 },
    { id: 2, text: 'Freelance Payment', amount: 800 },
    { id: 3, text: 'Rent', amount: -1200 }
];

// Function to generate a unique ID
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Function to add a transaction to the DOM list (READ)
function addTransactionDOM(transaction) {
    // Determine the sign (plus/minus) for styling and amount text
    const sign = transaction.amount < 0 ? '-' : '+';
    const item = document.createElement('li');

    // Add class based on value
    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

    item.innerHTML = `
        ${transaction.text} 
        <span>${sign}$${Math.abs(transaction.amount).toFixed(2)}</span>
        <button onclick="removeTransaction(${transaction.id})" class="delete-btn">x</button>
    `;

    list.appendChild(item);
}

// Function to update the balance (READ)
function updateBalance() {
    // Get all amounts from transactions
    const amounts = transactions.map(transaction => transaction.amount);

    // Calculate the total balance
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
    
    // Update the balance display in the UI
    balanceDisplay.innerText = `$${total}`;
}

// Function to remove transaction by ID (DELETE)
function removeTransaction(id) {
    // Filter out the transaction with the given ID
    transactions = transactions.filter(transaction => transaction.id !== id);

    // Re-initialize the app to refresh the list and balance
    init(); 
}

// Function to initialize the app
function init() {
    list.innerHTML = ''; // Clear the existing list

    // Add each transaction to the DOM
    transactions.forEach(addTransactionDOM);
    
    // Update the total balance
    updateBalance();
}

// Event listener for the form submission (CREATE)
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = textInput.value.trim();
    const amount = +amountInput.value.trim(); // The '+' converts the string to a number

    // Basic validation
    if (text === '' || amount === 0 || isNaN(amount)) {
        alert('Please add a valid description and a non-zero amount');
        return;
    }

    const transaction = {
        id: generateID(),
        text: text,
        amount: amount
    };

    // Add the new transaction to the array
    transactions.push(transaction);

    // Update the UI
    addTransactionDOM(transaction);
    updateBalance();

    // Clear form fields
    textInput.value = '';
    amountInput.value = '';
});

// Run the initialization function
init();