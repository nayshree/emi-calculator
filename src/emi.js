export const LIMITS = {
  amount: { label: 'Loan amount', min: 1000, max: 100_000_000 },
  rate: { label: 'Interest rate', min: 0, max: 50 },
  tenure: { label: 'Tenure', min: 1, max: 360 }, // months
};

/** Returns an error message for a raw input string, or '' if it is valid. */
export function validate(field, raw, unit = 'months') {
  const { label, min, max } = LIMITS[field];
  const text = String(raw).trim();
  if (text === '') return `${label} is required.`;

  const value = Number(text);
  if (!Number.isFinite(value)) return `${label} must be a number.`;

  if (field === 'tenure') {
    if (!Number.isInteger(value)) return `${label} must be a whole number of ${unit}.`;
    const factor = unit === 'years' ? 12 : 1;
    const months = value * factor;
    if (months < min || months > max) {
      return `${label} must be between 1 and ${max / factor} ${unit}.`;
    }
    return '';
  }

  if (value < min || value > max) {
    return `${label} must be between ${min.toLocaleString('en-IN')} and ${max.toLocaleString('en-IN')}.`;
  }
  return '';
}

/**
 * Reducing-balance EMI: P * r * (1 + r)^n / ((1 + r)^n - 1)
 * P = principal, r = monthly rate, n = number of months.
 */
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const emi = r === 0
    ? principal / months
    : (principal * r) / (1 - (1 + r) ** -months);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: Math.max(0, totalPayment - principal) };
}
