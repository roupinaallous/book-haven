import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">Book<span>Haven</span></Link>
          <p>An online bookstore for people who love getting lost in a good book.</p>
        </div>

        <nav aria-label="Explore">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/books">Books</Link></li>
            <li><Link to="/cart">Your cart</Link></li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <div>
          <h3>Get in touch</h3>
          <ul>
            <li>bookhaven@gmail.com</li>
            <li>Mon to Sat, 9:00 to 18:00</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Book Haven. All rights reserved.</span>
        <span>Built with React</span>
      </div>
    </footer>
  );
}

export default Footer;