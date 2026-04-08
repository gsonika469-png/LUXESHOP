import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleCart } from '../../store/cartSlice';
import { selectCartCount } from '../../store/cartSlice';
import { setSearchQuery, selectSearchQuery } from '../../store/productsSlice';
import './Navbar.css';

export default function Navbar() {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);
  const searchQuery = useSelector(selectSearchQuery);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Left */}
        <div className="navbar__left">
          <a href="#shop" className="navbar__link">Shop</a>
          <a href="#about" className="navbar__link">About</a>
        </div>

        {/* Logo */}
        <a href="/" className="navbar__logo">
          <span className="logo-text">LUXE</span>
          <span className="logo-dot">·</span>
        </a>

        {/* Right */}
        <div className="navbar__right">
          {/* Search */}
          <div className={`navbar__search ${searchOpen ? 'navbar__search--open' : ''}`}>
            {searchOpen && (
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={e => dispatch(setSearchQuery(e.target.value))}
                autoFocus
                className="navbar__search-input"
              />
            )}
            <button
              className="navbar__icon-btn"
              onClick={() => {
                setSearchOpen(o => !o);
                if (searchOpen) dispatch(setSearchQuery(''));
              }}
              aria-label="Toggle search"
            >
              {searchOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              )}
            </button>
          </div>

          {/* Cart */}
          <button
            className="navbar__icon-btn navbar__cart-btn"
            onClick={() => dispatch(toggleCart())}
            aria-label="Open cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount > 9 ? '9+' : cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
