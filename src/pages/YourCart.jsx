// src/pages/YourCart.jsx

import "./yourCart.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function YourCart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(stored);
  }, []);

  const updateQty = (id, newQty) => {
    if (newQty <= 0) return;

    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, qty: newQty } : item
    );

    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const deliveryFee = 30;

  if (cartItems.length === 0) {
    return (
      <section id="cartPage">
        <div className="cart-screen empty">
          <p>Your cart is empty.</p>
          <button onClick={() => navigate("/products")}>
            Go to Products
          </button>
        </div>
      </section>
    );
  }

  const item = cartItems[index];
  const amount = item.price * item.qty;
  const total = amount + deliveryFee;

  return (
    <section id="cartPage">
      <div className="cart-screen">

        {/* HEADER */}
        <div className="cart-header">
          <img
            src="/back.png"
            className="cart-back"
            onClick={() => navigate(-1)}
          />
          <h2>Your Cart</h2>
        </div>

        {/* SLIDER */}
        <div className="cart-slider-arrows">
          <button
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            ◀
          </button>

          <span>
            {index + 1} / {cartItems.length}
          </span>

          <button
            disabled={index === cartItems.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            ▶
          </button>
        </div>

        {/* PRODUCT */}
        <div className="cart-item-card">
          <img src={item.img} className="cart-item-img" />

          <div className="cart-item-info">
            <p className="cart-item-name">{item.name}</p>
            <p className="cart-item-desc">{item.description}</p>
            <p className="cart-item-price">₱{item.price}</p>

            <div className="qty-control">
              <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
            </div>
          </div>
        </div>

        {/* SUMMARY */}
        <div className="cart-summary">
          <p>Amount: <span>₱{amount}</span></p>
          <p>Discount: <span>₱0.00</span></p>
          <p>Delivery: <span>₱{deliveryFee}.00</span></p>
          <hr />
          <p className="cart-total">
            Total: <span>₱{total}</span>
          </p>
        </div>

        {/* CHECKOUT */}
        <button
          className="checkout-btn"
          onClick={() =>
            navigate("/place-order", {
              state: { product: item } // ✅ FIXED
            })
          }
        >
          Check out
        </button>

      </div>
    </section>
  );
}
