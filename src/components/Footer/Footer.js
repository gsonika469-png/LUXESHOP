import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__logo">LUXE<span style={{ color: 'var(--gold)' }}>·</span></div>
          <p className="footer__tagline">
            Premium fashion and lifestyle for the discerning individual. Curated with intention, delivered with care.
          </p>
          <div className="footer__socials">
            {['Instagram', 'Pinterest', 'Twitter'].map(s => (
              <a key={s} href="#!" className="social-link">{s[0]}</a>
            ))}
          </div>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <h4 className="footer__col-title">Shop</h4>
            <ul>
              {["Men's", "Women's", "Jewellery", "Electronics", "New Arrivals"].map(l => (
                <li key={l}><a href="#shop">{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Help</h4>
            <ul>
              {['Shipping Info', 'Returns', 'Size Guide', 'FAQ', 'Contact'].map(l => (
                <li key={l}><a href="#!">{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <ul>
              {['About Us', 'Careers', 'Press', 'Sustainability', 'Privacy'].map(l => (
                <li key={l}><a href="#!">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} LUXE. All rights reserved.</p>
        <p style={{ color: 'var(--mid)', fontSize: 12 }}>
          Built with React + Redux · API by FakeStoreAPI
        </p>
      </div>
    </footer>
  );
}
