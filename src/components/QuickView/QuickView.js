import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectQuickView, clearQuickView, showToast } from '../../store/uiSlice';
import { addToCart, openCart } from '../../store/cartSlice';
import './QuickView.css';

function StarsFull({ rate }) {
  return (
    <div className="qv-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24"
          fill={i < Math.round(rate) ? '#c9a96e' : 'none'}
          stroke="#c9a96e" strokeWidth="1.5"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
      <span style={{ fontSize: 12, color: 'var(--mid)', marginLeft: 6 }}>
        {rate} / 5
      </span>
    </div>
  );
}

export default function QuickView() {
  const dispatch = useDispatch();
  const product = useSelector(selectQuickView);
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      dispatch(addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      }));
    }
    dispatch(showToast({ message: `${qty} item${qty > 1 ? 's' : ''} added to cart`, type: 'success' }));
    dispatch(openCart());
    dispatch(clearQuickView());
  };

  return (
    <>
      <div
        className="qv-backdrop"
        onClick={() => { dispatch(clearQuickView()); setQty(1); }}
      />
      <div className="qv-modal fade-in">
        {/* Close */}
        <button
          className="qv-close"
          onClick={() => { dispatch(clearQuickView()); setQty(1); }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* Image */}
        <div className="qv-image">
          <img src={product.image} alt={product.title} />
        </div>

        {/* Details */}
        <div className="qv-details">
          <p className="qv-category">{product.category}</p>
          <h2 className="qv-title">{product.title}</h2>

          {product.rating && <StarsFull rate={product.rating.rate} />}

          <p className="qv-price">${product.price.toFixed(2)}</p>

          <p className="qv-desc">{product.description}</p>

          {/* Qty selector */}
          <div className="qv-actions">
            <div className="qv-qty">
              <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span className="qty-val" style={{ minWidth: 36, fontSize: 15 }}>{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
            </div>
            <button className="qv-add-btn" onClick={handleAdd}>
              Add to Cart — ${(product.price * qty).toFixed(2)}
            </button>
          </div>

          {/* Features */}
          <ul className="qv-features">
            <li>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Free shipping over $100
            </li>
            <li>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              30-day easy returns
            </li>
            <li>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Authenticity guaranteed
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
