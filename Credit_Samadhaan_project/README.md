
# Loan EMI Calculator

A responsive Loan EMI Calculator developed using React.js
as part of the Credit Samadhaan Frontend Developer
technical assignment.

## Overview

The application helps users estimate monthly loan
instalments, total interest and total repayment based
on the principal amount, annual interest rate and tenure.

## Features

- Real-time EMI calculation
- Interactive range sliders and numeric inputs
- Input validation with error messages
- Loan tenure in years or months
- Zero-interest loan support
- Principal and interest doughnut chart
- Indian currency formatting
- Reset functionality
- Responsive and accessible user interface
- Client-side calculations without personal data collection

## Technology Stack

- React.js
- Vite
- Tailwind CSS
- JavaScript
- Recharts
- Lucide React

## Installation

Clone the repository:

git clone https://github.com/Amarjeet274/credit-samadhaan-emi-calculator.git

Navigate to the project directory:

cd credit-samadhaan-emi-calculator

Install dependencies:

npm install

Start the development server:

npm run dev

## Production Build

npm run build

## Calculation Methodology

The application uses the standard reducing-balance
EMI formula:

EMI = P * R * (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal loan amount
- R = Monthly interest rate
- N = Loan tenure in months

Monthly interest rate = Annual interest rate / 1200

Total repayment = EMI * N

Total interest = Total repayment - Principal

For zero-interest loans:

EMI = Principal / Number of months

## Input Validation

- Loan amount: ₹1,000 to ₹10 crore
- Annual interest rate: 0% to 50%
- Loan tenure: 1 to 480 months
- Empty, negative and invalid values are rejected.

## Design Decisions

The application separates calculation logic, validation,
currency formatting and UI components to improve
maintainability and reusability.

All calculations are performed locally in the browser.
No backend or database is required.

## Disclaimer

The calculated EMI is an estimate. Actual repayment
amounts may vary depending on lender policies and fees.

## Author

Amarjeet Maurya

GitHub: https://github.com/Amarjeet274

Portfolio:
https://amarjeet-maurya-portfolio.vercel.app/
