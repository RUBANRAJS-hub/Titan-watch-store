import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Column 1: Brand Info */}
        <div className="footer-column footer-brand">
          <h3>TITAN</h3>
          <p className="brand-pitch">
            Crafting timeless excellence since 1984. Titan blends standard watchmaking with modern design aesthetics, delivering luxury that speaks for itself on every wrist.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-column footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/about">About Titan</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="footer-column footer-contact">
          <h4>Contact Info</h4>
          <p><strong>Address:</strong> Titan Company Limited, Integrity, No. 193, Veerasandra, Electronics City P.O., Off Hosur Main Road, Bengaluru - 560100</p>
          <p><strong>Email:</strong> customercare@titan.co.in</p>
          <p><strong>Phone:</strong> 1800-266-0123</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Titan Company Limited. All rights reserved.</p>
        <p className="developer-tag">Designed & Developed by Titan Store Developer Team</p>
      </div>
    </footer>
  );
}
