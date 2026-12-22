import { Link } from 'react-router-dom';
import { ArrowRight, Utensils } from 'lucide-react';
import './HeroBanner.css';

export default function HeroBanner() {
  return (
    <section className="hero-banner" aria-label="Mother's Kitchen home">
      <div className="hero-banner-image-container">
        <img 
          src="/images/hero.jpg"
          alt="A selection of freshly prepared restaurant dishes"
          className="hero-banner-image"
          loading="eager"
        />
        <div className="hero-banner-overlay" />
      </div>
      
      <div className="hero-banner-content">
        <span className="hero-banner-chip"><Utensils size={14} /> Mother's Kitchen</span>
        <h1 className="hero-banner-title">
          Every Meal<br />
          Feels Like <span className="text-highlight">Home.</span>
        </h1>
        <p className="hero-banner-subtitle">
          Meals that feel like home. Experience authentic, comforting recipes crafted with love.
        </p>
        <div className="hero-banner-actions">
          <Link className="btn-primary" to="/menu">
            Explore Menu <ArrowRight size={18} />
          </Link>
          <Link className="btn-outline hero-btn-secondary" to="/about">
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
