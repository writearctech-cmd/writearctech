import React from 'react';
import { render, screen } from '@testing-library/react';
import MyBookings from './MyBookings';

test('renders My Bookings heading', () => {
  render(<MyBookings />);
  const headingElement = screen.getByText(/My Bookings/i);
  expect(headingElement).toBeInTheDocument();
});
