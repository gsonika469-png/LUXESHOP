import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { openCart } from '../../store/cartSlice';
import { setQuickView } from '../../store/uiSlice';
import { showToast } from '../../store/uiSlice';
import './ProductCard.css';

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`star ${i < Math.round(rating) ? 'star--filled' : ''}`}
          width="11" height="11" viewBox="0 0 24 24"
          fill={i < Math.round(rating) ? 'currentColor' : 'none'}
          stroke="currentColor" strokeWidth="1.5"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      <span className="rating-count">({rating.count})</span>
    </div>
  );
}

export default function ProductCard({ product, index }) {
  const dispatch = useDispatch();
  const [isWished, setIsWished] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    }));
    dispatch(showToast({ message: 'Added to cart', type: 'success' }));
    dispatch(openCart());
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    dispatch(setQuickView(product));
  };

  const handleWish = (e) => {
    e.stopPropagation();
    setIsWished(w => !w);
    dispatch(showToast({
      message: isWished ? 'Removed from wishlist' : 'Added to wishlist',
      type: 'info',
    }));
  };

  const delay = `${0.05 * (index % 8)}s`;

  return (
    <article
      className="product-card fade-up"
      style={{ animationDelay: delay }}
      onClick={handleQuickView}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && handleQuickView(e)}
    >
      {/* Image area */}
      <div className="card-image">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />

        {/* Badges */}
        {product.rating?.rate >= 4.5 && (
          <span className="badge badge--hot">Hot</span>
        )}
        {product.price < 20 && (
          <span className="badge badge--sale">Sale</span>
        )}

        {/* Wishlist */}
        <button
          className={`wish-btn ${isWished ? 'wish-btn--active' : ''}`}
          onClick={handleWish}
          aria-label="Toggle wishlist"
        >
          <svg width="16" height="16" viewBox="0 0 24 24"
            fill={isWished ? 'currentColor' : 'none'}
            stroke="currentColor" strokeWidth="1.5"
          >
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/>
          </svg>
        </button>

        {/* Hover overlay */}
        <div className="card-overlay">
          <button className="overlay-btn" onClick={handleQuickView}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            Quick View
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="card-info">
        <p className="card-category">{product.category}</p>
        <h3 className="card-title">{product.title}</h3>
        {product.rating && <StarRating rating={product.rating} />}

        <div className="card-footer">
          <span className="card-price">${product.price.toFixed(2)}</span>
          <button
            className={`add-btn ${added ? 'add-btn--added' : ''}`}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Added
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
