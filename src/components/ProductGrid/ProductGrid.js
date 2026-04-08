import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredProducts, selectStatus } from '../../store/productsSlice';
import ProductCard from '../ProductCard/ProductCard';
import './ProductGrid.css';

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton skeleton-line" style={{ width: '60%' }} />
        <div className="skeleton skeleton-line" style={{ width: '40%', marginTop: 8 }} />
        <div className="skeleton skeleton-line" style={{ width: '30%', marginTop: 8 }} />
      </div>
    </div>
  );
}

export default function ProductGrid() {
  const products = useSelector(selectFilteredProducts);
  const status = useSelector(selectStatus);

  if (status === 'loading') {
    return (
      <div className="product-grid">
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="grid-error">
        <p>Failed to load products. Please try again.</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="grid-empty">
        <p>No products found.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  );
}
