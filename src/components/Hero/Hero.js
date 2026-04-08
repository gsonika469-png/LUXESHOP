import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      {/* Noise texture overlay */}
      <div className="hero__noise" />
      {/* Gold orbs / ambient blobs */}
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />

      <div className="hero__content">
        <div className="hero__tag fade-up" style={{ animationDelay: '0.1s' }}>
          New Collection — Spring 2026
        </div>

        <h1 className="hero__title fade-up" style={{ animationDelay: '0.2s' }}>
          Wear What<br />
          <em>Moves You</em>
        </h1>

        <p className="hero__subtitle fade-up" style={{ animationDelay: '0.35s' }}>
          Curated pieces from the world's finest ateliers,<br />
          delivered to your door.
        </p>

        <div className="hero__actions fade-up" style={{ animationDelay: '0.5s' }}>
          <a href="#shop" className="btn btn--primary">
            Explore Collection
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#shop" className="btn btn--ghost">View Lookbook</a>
        </div>

        {/* Stats row */}
        <div className="hero__stats fade-up" style={{ animationDelay: '0.65s' }}>
          <div className="hero__stat">
            <span className="stat-num">2k+</span>
            <span className="stat-label">Products</span>
          </div>
          <div className="hero__divider" />
          <div className="hero__stat">
            <span className="stat-num">50+</span>
            <span className="stat-label">Brands</span>
          </div>
          <div className="hero__divider" />
          <div className="hero__stat">
            <span className="stat-num">98%</span>
            <span className="stat-label">Satisfaction</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll fade-in" style={{ animationDelay: '1s' }}>
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
