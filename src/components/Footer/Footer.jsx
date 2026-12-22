import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { restaurant } from '../../config/restaurant';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <svg className="site-footer-wave" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 64H1440V18C1200 50 1020 55 760 39C500 23 250 20 0 43Z" fill="#5f1822" />
      </svg>
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <img src="/logo.png" alt="" className="site-footer-logo" />
          <div>
            <h2>{restaurant.name}</h2>
            <p>{restaurant.tagline}</p>
          </div>
        </div>
        <nav className="site-footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/about">About Us</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/cart">Cart</Link>
        </nav>
        <div className="site-footer-contact">
          <span>WhatsApp: {restaurant.whatsappDisplay}</span>
          <a
            href={`https://wa.me/${restaurant.whatsappInternational}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            Message us on WhatsApp
          </a>
        </div>
      </div>
      <div className="site-footer-bottom">
        Copyright {new Date().getFullYear()} Mother's Kitchen. All rights reserved.
      </div>
    </footer>
  );
}
