import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders rooms page by default', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', { name: /Rooms/i });
  expect(headingElement).toBeInTheDocument();
});
