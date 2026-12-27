# Budget-Friendly

A responsive personal finance application built using HTML, CSS, and vanilla JavaScript. Budget-Friendly helps users manage income, track expenses, monitor their balance, and display financial amounts in Canadian and US dollars.

## Features

- Add and delete income and expense transactions.
- Automatically calculate total income, expenses, and remaining balance.
- Categorize transactions and record transaction dates.
- Filter transactions by income, expenses, or all transactions.
- Save and restore transactions using browser localStorage.
- Convert displayed amounts between CAD and USD using an external exchange rate API.
- Handle API request failures gracefully.
- Responsive design for desktop and mobile devices.

## Technologies Used

| Technology        | Purpose                                |
| ----------------- | -------------------------------------- |
| HTML5             | Application structure                  |
| CSS3              | Styling and responsive layout          |
| JavaScript (ES6+) | Application logic and DOM manipulation |
| LocalStorage      | Persistent browser storage             |
| Frankfurter API   | Currency exchange rates                |
| Intl.NumberFormat | Currency formatting                    |

## Project Structure

```text
Budget-Friendly/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How It Works

1. The user enters transaction details through the form.
2. JavaScript creates a transaction object and stores it in an array.
3. The application dynamically renders transactions and calculates financial totals.
4. Transactions are saved in localStorage and restored when the page reloads.
5. Users can switch between CAD and USD using the currency dropdown.

All transaction amounts are stored in CAD. Currency conversion only affects displayed values, preserving the original transaction data.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/DilpreetDMahal/Budget-Friendly.git
```

Navigate to the project directory:

```bash
cd Budget-Friendly
```

Open the project using VS Code and launch `index.html` with the Live Server extension.

No additional dependencies or API keys are required.

## API Integration

The application uses the Frankfurter API to retrieve CAD-to-USD reference exchange rates.

API documentation: https://frankfurter.dev/

An internet connection is required for currency conversion. Transaction management and locally stored data remain available without the API.

## Future Improvements

- Edit existing transactions
- Monthly spending summaries
- Expense visualization and charts
- Savings goals
- CSV export
- Additional currency support

## Author

**Dilpreet Mahal**

GitHub: [DilpreetDMahal](https://github.com/DilpreetDMahal)
