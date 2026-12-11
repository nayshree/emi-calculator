# Loan EMI Calculator

A small React component that calculates the monthly EMI, total interest and total payment for a loan.

## Run it

Needs Node 18 or later.

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # unit and component tests
npm run build   # production build in dist/
```

## Formula

Reducing-balance method:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

`P` is the loan amount, `r` the monthly rate (annual rate / 12 / 100) and `n` the number of months.
At 0% interest, EMI is `P / n`.

## Validation

| Input | Accepted |
| --- | --- |
| Loan amount | ₹1,000 to ₹10,00,00,000 |
| Interest rate | 0% to 50% per year |
| Tenure | Whole number, 1 to 360 months (or 1 to 30 years) |

Errors appear under the field, and results are hidden until all inputs are valid.

## Structure

- `src/emi.js`: calculation and validation (no React)
- `src/EmiCalculator.jsx`: the component
- `src/*.test.*`: tests
