import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems, selectCartTotal, selectCartOpen,
  closeCart, removeFromCart, updateQuantity, clearCart
} from '../../store/cartSlice';
import { showToast } from '../../store/uiSlice';
import './CartDrawer.css';

function CartItem({ item }) {
  const dispatch = useDispatch();
  return (
    <div className="cart-item">
      <div className="cart-item__img">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="cart-item__info">
        <p className="cart-item__title">{item.title}</p>
        <p className="cart-item__price">${(item.price * item.quantity).toFixed(2)}</p>
        <div className="cart-item__qty">
          <button
            className="qty-btn"
            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
          >−</button>
          <span className="qty-val">{item.quantity}</span>
          <button
            className="qty-btn"
            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
          >+</button>
        </div>
      </div>
      <button
        className="cart-item__remove"
        onClick={() => dispatch(removeFromCart(item.id))}
        aria-label="Remove item"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>
  );
}

export default function CartDrawer() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const isOpen = useSelector(selectCartOpen);

  const handleCheckout = () => {
    dispatch(clearCart());
    dispatch(closeCart());
    dispatch(showToast({ message: 'Order placed! Thank you 🎉', type: 'success' }));
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cart-backdrop ${isOpen ? 'cart-backdrop--visible' : ''}`}
        onClick={() => dispatch(closeCart())}
      />

      {/* Drawer */}
      <aside className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`}>
        {/* Header */}
        <div className="cart-drawer__header">
          <div>
            <h2 className="cart-drawer__title">Your Cart</h2>
            {items.length > 0 && (
              <p className="cart-drawer__count">{items.length} item{items.length > 1 ? 's' : ''}</p>
            )}
          </div>
          <button
            className="cart-drawer__close"
            onClick={() => dispatch(closeCart())}
            aria-label="Close cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <p>Your cart is empty</p>
              <button className="btn btn--ghost" style={{ marginTop: 16 }} onClick={() => dispatch(closeCart())}>
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map(item => <CartItem key={item.id} item={item} />)
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-total">
              <span>Total</span>
              <span className="cart-total__amount">${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button
              className="clear-btn"
              onClick={() => dispatch(clearCart())}
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
