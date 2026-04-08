import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { loadProducts, loadCategories } from './store/productsSlice';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import CategoryFilter from './components/CategoryFilter/CategoryFilter';
import ProductGrid from './components/ProductGrid/ProductGrid';
import CartDrawer from './components/CartDrawer/CartDrawer';
import QuickView from './components/QuickView/QuickView';
import Toast from './components/Toast/Toast';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadCategories());
    dispatch(loadProducts('all'));
  }, [dispatch]);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <section id="shop" className="shop-section">
          <div className="section-header">
            <span className="section-tag">Collection</span>
            <h2 className="section-title">Curated Pieces</h2>
            <p className="section-sub">Timeless designs for the discerning individual</p>
          </div>
          <CategoryFilter />
          <ProductGrid />
        </section>
      </main>
      <Footer />
      <CartDrawer />
      <QuickView />
      <Toast />
    </div>
  );
}

export default App;
