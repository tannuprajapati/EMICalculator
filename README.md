# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React. It helps users calculate their monthly loan instalments, total interest payable, and total repayment amount based on the loan amount, annual interest rate, and loan tenure.

## Features

- Calculate monthly EMI using the standard EMI formula.
- Display total interest and total payment.
- Visualize the loan breakdown using a pie chart.
- Validate loan amount, interest rate, and loan tenure.
- Show individual error messages for invalid inputs.
- Support 0% interest rate calculations.
- Reset inputs and calculation results.
- Responsive design for desktop and mobile devices.
- Display currency values in Indian Rupees (₹).

## Tech Stack

- **React.js** – Frontend development
- **Vite** – Development and build tool
- **JavaScript** – Calculation and application logic
- **CSS3** – Styling and responsive design
- **Recharts** – Pie chart visualization

## EMI Formula

The calculator uses the standard EMI formula:

\[
EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n-1}
\]

Where:

- `P` = Principal loan amount
- `r` = Monthly interest rate (Annual rate / 12 / 100)
- `n` = Loan tenure in months

For a 0% interest rate, the EMI is calculated as:

`EMI = Principal Amount / Loan Tenure`

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/tannuprajapati/EMI_Calculator
```

### 2. Navigate to the project folder

```bash
cd loan-emi-calculator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal to view the application.

## Input Validation

The calculator includes the following validation rules:

- Loan amount must be greater than zero.
- Maximum loan amount is ₹10 crore.
- Annual interest rate must be between 0% and 100%.
- Loan tenure must be a whole number between 1 and 600 months.
- All input fields are required.

## Project Structure

```text
loan-emi-calculator/
├── src/
│   ├── components/
│   │   └── EmiCalculator.jsx
│   ├── utils/
│   │   └── calculateEMI.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Future Improvements

- Add yearly and monthly tenure options.
- Add an EMI amortization schedule.
- Allow users to download loan calculation results.

## Author

**Tannu Saniya**

B.Tech – Computer Science and Engineering (AI & ML)

