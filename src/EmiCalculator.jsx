import { useState } from 'react';
import { calculateEmi, validate } from './emi.js';

const money = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});

function Field({ id, label, value, error, onChange, onBlur, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="control">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {children}
      </div>
      {error && (
        <p className="error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function EmiCalculator() {
  const [values, setValues] = useState({ amount: '500000', rate: '9.5', tenure: '5' });
  const [unit, setUnit] = useState('years');
  const [touched, setTouched] = useState({});

  const errors = {
    amount: validate('amount', values.amount),
    rate: validate('rate', values.rate),
    tenure: validate('tenure', values.tenure, unit),
  };
  const isValid = Object.values(errors).every((e) => !e);

  const result = isValid
    ? calculateEmi(
        Number(values.amount),
        Number(values.rate),
        Number(values.tenure) * (unit === 'years' ? 12 : 1),
      )
    : null;

  const fieldProps = (name) => ({
    id: name,
    value: values[name],
    error: touched[name] ? errors[name] : '',
    onChange: (value) => {
      setValues((v) => ({ ...v, [name]: value }));
      setTouched((t) => ({ ...t, [name]: true }));
    },
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
  });

  const show = (n) => (result ? money.format(n) : '—');

  return (
    <main className="card">
      <h1>Loan EMI Calculator</h1>

      <form noValidate onSubmit={(e) => e.preventDefault()}>
        <Field label="Loan amount (₹)" {...fieldProps('amount')} />
        <Field label="Interest rate (% per year)" {...fieldProps('rate')} />
        <Field label="Tenure" {...fieldProps('tenure')}>
          <select aria-label="Tenure unit" value={unit} onChange={(e) => setUnit(e.target.value)}>
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </Field>
      </form>

      <section className="results" aria-live="polite">
        <div className="primary">
          <span>Monthly EMI</span>
          <output data-testid="emi">{show(result?.emi)}</output>
        </div>
        <div>
          <span>Total interest</span>
          <output data-testid="interest">{show(result?.totalInterest)}</output>
        </div>
        <div>
          <span>Total payment</span>
          <output data-testid="total">{show(result?.totalPayment)}</output>
        </div>
      </section>
    </main>
  );
}
