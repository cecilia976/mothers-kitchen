import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '../CustomerPages.css';

export default function About() {
  return (
    <article className="customer-page about-page">
      <header className="customer-page-heading">
        <span className="customer-eyebrow">About Mother's Kitchen</span>
        <h1>Good food, <em>great vibes.</em></h1>
      </header>
      <section className="about-story">
        <div className="about-story-copy">
          <h2>Meals that feel like home.</h2>
          <p>
            Mother's Kitchen brings comforting meals and refreshing drinks together
            in one welcoming menu. Explore familiar favourites, hearty main dishes,
            and something sweet for every appetite.
          </p>
          <p>
            Experience authentic, comforting recipes crafted with love. Delivered
            hot and fresh to your door in under 45 minutes.
          </p>
          <Link className="btn-primary" to="/menu">
            Explore our menu <ArrowRight size={18} />
          </Link>
        </div>
        <img
          className="about-story-image"
          src="/images/salmon.jpg"
          alt="Grilled salmon with fresh vegetables"
          loading="lazy"
        />
      </section>
    </article>
  );
}
