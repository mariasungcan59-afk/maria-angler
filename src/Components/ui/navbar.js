import React from 'react';
import './navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        MARIA'S <span>ANGLER</span>
      </div>
      
      <ul className="navbar-links">
        <li><a href="#home">HOME</a></li>
        <li><a href="#shop">SHOP</a></li>
        <li><a href="#blog">BLOG</a></li>
        <li><a href="#about">ABOUT</a></li>
        <li><a href="#contact">CONTACT</a></li>
      </ul>

      <div className="navbar-actions">
        <button className="icon-btn">🔍</button>
        <button className="icon-btn">👤</button>
        <button className="icon-btn">🛒 <span className="cart-count">0</span></button>
      </div>
    </nav>
  );
};

export default Navbar;