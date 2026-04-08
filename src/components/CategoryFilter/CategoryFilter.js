import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCategories, selectActiveCategory,
  setCategory, loadProducts
} from '../../store/productsSlice';
import './CategoryFilter.css';

export default function CategoryFilter() {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const active = useSelector(selectActiveCategory);

  const handleSelect = (cat) => {
    dispatch(setCategory(cat));
    dispatch(loadProducts(cat));
  };

  const labelMap = {
    all: 'All',
    "men's clothing": "Men",
    "women's clothing": "Women",
    jewelery: "Jewellery",
    electronics: "Electronics",
  };

  return (
    <div className="category-filter fade-up" style={{ animationDelay: '0.2s' }}>
      {categories.map(cat => (
        <button
          key={cat}
          className={`cat-btn ${active === cat ? 'cat-btn--active' : ''}`}
          onClick={() => handleSelect(cat)}
        >
          {labelMap[cat] || cat}
        </button>
      ))}
    </div>
  );
}
