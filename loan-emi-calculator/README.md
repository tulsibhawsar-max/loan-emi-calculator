# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite.

## Features
- Inputs for loan amount, annual interest rate and tenure in years.
- Live EMI, total interest and total repayment calculations.
- Input validation with clear field-level error messages.
- Supports a 0% interest rate.
- INR currency formatting and responsive layout.
- Reset button with example values.

## EMI formula

For a reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` is the principal loan amount.
- `r` is the monthly interest rate (annual rate / 12 / 100).
- `n` is the number of monthly instalments.

For a 0% interest rate, EMI is calculated as `P / n`.

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Validation limits
- Loan amount: greater than ₹0 and up to ₹10 crore.
- Annual interest rate: 0% to 100%.
- Tenure: at least 1 month and up to 30 years.

This calculator provides an estimate only. Actual loan terms, fees and payment schedules may vary by lender.
