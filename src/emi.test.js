import { describe, expect, it } from 'vitest';
import { calculateEmi, validate } from './emi.js';

describe('calculateEmi', () => {
  it('matches the standard reducing-balance formula', () => {
    const { emi, totalInterest, totalPayment } = calculateEmi(500000, 9.5, 60);
    expect(emi).toBeCloseTo(10500.93, 2);
    expect(totalPayment).toBeCloseTo(emi * 60, 6);
    expect(totalInterest).toBeCloseTo(totalPayment - 500000, 6);
  });

  it('handles a 0% rate without dividing by zero', () => {
    expect(calculateEmi(12000, 0, 12)).toEqual({ emi: 1000, totalPayment: 12000, totalInterest: 0 });
  });
});

describe('validate', () => {
  it.each([
    ['amount', '', /required/],
    ['amount', 'abc', /must be a number/],
    ['amount', '-5000', /between/],
    ['rate', '51', /between/],
    ['tenure', '1.5', /whole number/],
    ['tenure', '0', /between/],
  ])('rejects %s = "%s"', (field, raw, message) => {
    expect(validate(field, raw)).toMatch(message);
  });

  it('applies the tenure limit in the selected unit', () => {
    expect(validate('tenure', '30', 'years')).toBe('');
    expect(validate('tenure', '31', 'years')).toMatch(/between 1 and 30 years/);
    expect(validate('tenure', '360', 'months')).toBe('');
  });
});
