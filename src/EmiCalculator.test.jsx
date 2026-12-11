// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import EmiCalculator from './EmiCalculator.jsx';

afterEach(cleanup);

it('shows results, then an error and no results for bad input', () => {
  render(<EmiCalculator />);
  expect(screen.getByTestId('emi').textContent).toContain('10,500.93');

  fireEvent.change(screen.getByLabelText(/loan amount/i), { target: { value: 'abc' } });
  expect(screen.getByRole('alert').textContent).toMatch(/must be a number/);
  expect(screen.getByTestId('emi').textContent).toBe('—');
});
