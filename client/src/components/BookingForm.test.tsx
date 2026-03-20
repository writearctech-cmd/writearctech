import React from 'react';
import { render, screen } from '@testing-library/react';
import BookingForm from './BookingForm';

test('renders booking form', () => {
  render(<BookingForm />);
  const headingElement = screen.getByRole('heading', { name: /Book a Room/i });
  expect(headingElement).toBeInTheDocument();
});
