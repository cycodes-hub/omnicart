import { useLocation, useNavigate } from "react-router-dom";
import "./Confirmation.css";

export default function Confirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const product = state?.product;

  return (
    <section className="confirm-page">
      <div className="confirm-box">

        <h2>✔ Order Successful!</h2>

        {product && (
          <>
            <img src={product.img} className="confirm-img" />

            <p className="confirm-name">{product.name}</p>
            <p className="confirm-price">₱{product.price}</p>
          </>
        )}

        <p className="confirm-text">
          Your order has been placed successfully.  
          Expect delivery in 3–4 days.
        </p>

        <button className="confirm-btn" onClick={() => navigate("/products")}>
          Continue Shopping
        </button>

      </div>
    </section>
  );
}
