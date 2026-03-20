import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import RoomList from './RoomList';

test('renders rooms list', () => {
  render(
    <Router>
      <RoomList />
    </Router>
  );
  const headingElement = screen.getByText(/Rooms/i);
  expect(headingElement).toBeInTheDocument();
});
