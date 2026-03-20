import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import RoomList from './components/RoomList';
import BookingForm from './components/BookingForm';
import MyBookings from './components/MyBookings';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Meeting Room Booking</h1>
          <nav>
            <Link to="/">Rooms</Link>
            <Link to="/bookings">My Bookings</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<RoomList />} />
            <Route path="/bookings" element={<MyBookings />} />
            <Route path="/book/:roomId" element={<BookingForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
