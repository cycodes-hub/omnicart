import "./PlaceOrder.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { auth, db } from "../firebaseConfig";
import { doc, getDoc, updateDoc, addDoc, collection } from "firebase/firestore";

export default function PlaceOrder() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product;

  const [payment, setPayment] = useState("COD");
  const [walletBalance, setWalletBalance] = useState(0);
  const [loading, setLoading] = useState(false);

  const delivery = 30;
  const total = product?.price + delivery;

  // 🔹 GET WALLET BALANCE
  useEffect(() => {
    const fetchWallet = async () => {
      if (!auth.currentUser) return;

      const uid = auth.currentUser.uid;
      const userRef = doc(db, "users", uid);
      const snap = await getDoc(userRef);

      if (snap.exists()) {
        setWalletBalance(snap.data().walletBalance || 0);
      }
    };

    fetchWallet();
  }, []);

  if (!product) {
    return (
      <div style={{ padding: 30 }}>
        <h2>No item selected</h2>
        <button onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  // 🔹 PLACE ORDER
  const handlePlaceOrder = async () => {
    if (!auth.currentUser) {
      alert("Please login first");
      return;
    }

    setLoading(true);

    try {
      const uid = auth.currentUser.uid;
      const userRef = doc(db, "users", uid);

      // WALLET PAYMENT
      if (payment === "WALLET") {
        if (walletBalance < total) {
          alert("Insufficient wallet balance");
          setLoading(false);
          return;
        }

        await updateDoc(userRef, {
          walletBalance: walletBalance - total,
        });
      }

      // SAVE ORDER
      await addDoc(collection(db, "orders"), {
        userId: uid,
        productName: product.name,
        price: product.price,
        delivery,
        total,
        paymentMethod: payment,
        status: "Pending",
        createdAt: new Date(),
      });

      alert("Order placed successfully!");
      navigate("/confirmation", { state: { product } });

    } catch (error) {
      alert("Error placing order");
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <section id="placeOrderPage">

        {/* HEADER */}
        <div className="po-header">
          <img
            src="/back.png"
            className="po-back"
            onClick={() => navigate(-1)}
          />
          <h2>Place Order</h2>
        </div>

        {/* PRODUCT */}
        <div className="po-product-box">
          <img src={product.img} className="po-product-img" />
          <div className="po-info">
            <p className="po-name">{product.name}</p>
            <p className="po-desc">{product.description}</p>
            <p className="po-price">₱{product.price}</p>
            <p className="po-qty">• 1 ×</p>
          </div>
        </div>

        {/* PAYMENT */}
        <h3 className="po-section-title">Select Payment</h3>

        <div className="po-payment-options">
          <button
            className={payment === "COD" ? "po-pay-active" : "po-pay"}
            onClick={() => setPayment("COD")}
          >
            COD
          </button>

          <button
            className={payment === "WALLET" ? "po-pay-active" : "po-pay"}
            onClick={() => setPayment("WALLET")}
          >
            Omnicart Wallet (₱{walletBalance})
          </button>
        </div>

        {/* SUMMARY */}
        <h3 className="po-section-title">Over All</h3>

        <div className="po-summary-box">
          <p>Item: <span>{product.name}</span></p>
          <p>Price: <span>₱{product.price}</span></p>
          <p>Quantity: <span>1</span></p>
          <p>Payment: <span>{payment}</span></p>
          <p>Expected Delivered: <span>3–4 days</span></p>
          <hr />
          <p>Amount: <span>₱{product.price}</span></p>
          <p>Discount: <span>₱0.00</span></p>
          <p>Delivery: <span>₱{delivery}.00</span></p>
          <p className="po-total">Total: <span>₱{total}</span></p>
        </div>

        {/* BUTTON */}
        <button
          className="po-order-btn"
          onClick={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? "Processing..." : "Place Order"}
        </button>
    </section>
  );
}
