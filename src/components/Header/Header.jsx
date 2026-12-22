import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Search, ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';
import './Header.css';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About Us' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="header" role="banner">
      <Link className="header-brand" to="/" aria-label="Mother's Kitchen home">
        <img src="/logo.png" alt="" className="header-brand-logo" />
        <span>Mother's Kitchen</span>
      </Link>

      <nav className="header-nav" aria-label="Customer navigation">
        {links.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => isActive ? 'active' : ''}>
            {label}
          </NavLink>
        ))}
        <NavLink to="/cart" className={({ isActive }) => isActive ? 'active' : ''}>Cart</NavLink>
      </nav>

      <form className="header-search" onSubmit={handleSearch} role="search">
        <Search size={18} className="header-search-icon" />
        <input
          type="search"
          className="header-search-input"
          placeholder="Search for delicious food & drinks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search for food"
          id="header-search"
        />
      </form>

      <div className="header-right">
        <button
          className="header-mobile-menu"
          onClick={() => setMobileOpen(open => !open)}
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <MenuIcon size={20} />}
        </button>
        <Link
          className="header-icon-btn"
          to="/cart"
          aria-label={`Shopping cart with ${itemCount} items`}
        >
          <ShoppingBag size={20} />
          {itemCount > 0 && <span className="header-badge">{itemCount}</span>}
        </Link>
      </div>
      {mobileOpen && (
        <nav className="header-mobile-nav" aria-label="Mobile navigation">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setMobileOpen(false)}>
            Cart{itemCount > 0 ? ` (${itemCount})` : ''}
          </NavLink>
        </nav>
      )}
    </header>
  );
}
