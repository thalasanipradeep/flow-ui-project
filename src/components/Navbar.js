import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ padding: '10px', background: '#1976d2', color: '#fff' }}>
      <h2 style={{ display: 'inline-block', marginRight: '20px' }}>Campus Booking</h2>
      <Link to="/dashboard" style={{ color: '#fff', marginRight: '10px' }}>COLLEGE</Link>
      <Link to="/resources" style={{ color: '#fff', marginRight: '10px' }}>Resources</Link>
      <Link to="/login" style={{ color: '#fff' }}>Login</Link>
    </nav>
  );
};

export default Navbar;
