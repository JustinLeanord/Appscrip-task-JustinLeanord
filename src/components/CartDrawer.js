import React from "react";
import "./CartDrawer.css";

const CartDrawer = ({ isOpen, onClose, cart, removeFromCart }) => {
  return (
    <div className={`cart-drawer ${isOpen ? "open" : ""}`}>
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty 🛒</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="cart-info">
                <p className="cart-title">{item.title}</p>
                <p className="cart-price">${item.price}</p>
              </div>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="cart-footer">
        <p className="total">
          Total: $
          {cart.reduce((sum, i) => sum + i.price, 0).toFixed(2)}
        </p>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  );
};

export default CartDrawer;