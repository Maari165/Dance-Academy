import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Narendra Dance Academy</h3>
          <p>Join us to learn the art of dance with passion, grace, and rhythm.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/classes">Classes</a></li>
            <li><a href="/register">Register</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>Email: info@narendradance.com</p>
          <p>Phone: +91-9XXX-XXXX-XX</p>
          <p>Address: Dance Studio, City Center</p>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="https://facebook.com" className="social-icon" rel="noopener noreferrer" target="_blank">📘</a>
            <a href="https://instagram.com" className="social-icon" rel="noopener noreferrer" target="_blank">📷</a>
            <a href="https://twitter.com" className="social-icon" rel="noopener noreferrer" target="_blank">🐦</a>
            <a href="https://youtube.com" className="social-icon" rel="noopener noreferrer" target="_blank">▶️</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Narendra Dance Academy. All rights reserved. | Designed with ❤️ for Dance Lovers</p>
      </div>
    </footer>
  );
}

export default Footer;
