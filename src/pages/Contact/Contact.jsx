import { MessageCircle, Phone } from 'lucide-react';
import { restaurant } from '../../config/restaurant';
import '../CustomerPages.css';

export default function Contact() {
  return (
    <section className="customer-page contact-page">
      <header className="customer-page-heading">
        <span className="customer-eyebrow">Get in touch</span>
        <h1>Contact Mother's Kitchen</h1>
        <p>We would love to hear from you. Reach us directly by phone or WhatsApp.</p>
      </header>
      <div className="contact-card">
        <span className="contact-card-icon"><MessageCircle size={25} /></span>
        <div>
          <h2>WhatsApp</h2>
          <p>{restaurant.whatsappDisplay}</p>
        </div>
        <a
          className="btn-primary"
          href={`https://wa.me/${restaurant.whatsappInternational}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} /> Message us
        </a>
        <a className="contact-phone-link" href={`tel:${restaurant.whatsappDisplay}`}>
          <Phone size={17} /> Call {restaurant.whatsappDisplay}
        </a>
      </div>
    </section>
  );
}
