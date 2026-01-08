// src/pages/OmniProducts.jsx (BUONG UPDATED CODE - May Search Functionality)

import "./omniProducts.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { omniProducts } from "../data/omniProducts";

export default function OmniProducts() {
    const navigate = useNavigate();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showCartPopup, setShowCartPopup] = useState(false);
    
    // --- SEARCH FUNCTIONALITY STATE ---
    const [searchTerm, setSearchTerm] = useState(""); 

    // --- SEARCH HANDLER ---
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    // --- FILTERING LOGIC ---
    // I-filter ang products base sa searchTerm
    const filteredProducts = omniProducts.filter(p => 
        // Case-insensitive search sa product name
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    // ---------------------------------
    

    const handleBuyNow = () => {
        if (!selectedProduct) return;
        navigate("/place-order", { state: { product: selectedProduct } });
    };

    const handleAddToCart = () => {
        if (!selectedProduct) return;

        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        // check if product already exists → increase qty
        const existing = cart.findIndex((i) => i.id === selectedProduct.id);

        if (existing !== -1) {
            cart[existing].qty += 1;
        } else {
            cart.push({ ...selectedProduct, qty: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        setShowCartPopup(true);
        setSelectedProduct(null); // Close the popup after adding to cart

        setTimeout(() => setShowCartPopup(false), 3000);
    };

    return (
        <section id="productsPage">
            <div className="products-page">
                    {/* HEADER */}
                    <div className="products-header">
                        <div className="logo-side">
                            <img src="/omniLogo.PNG" className="products-logo" alt="omniCart logo" />
                            <span className="brand-text">omniCart</span>
                        </div>
                        <span className="product-title">Products</span>
                    </div>

                    {/* SEARCH + ICONS */}
                    <div className="search-icons-row">
                        <div className="search-bar">
                            <img src="/search.png" className="search-icon" alt="search icon" />
                            <input 
                                type="text" 
                                placeholder="search" 
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                        </div>

                        <div className="right-icons">
                            <img
                                src="/home.png"
                                className="right-icon-btn"
                                alt="home button"
                                onClick={() => navigate("/home")}
                            />
                            
                            <img
                                src="/cart.png"
                                className="right-icon-btn"
                                alt="cart button"
                                onClick={() => navigate("/cart")}
                                style={{ cursor: "pointer" }}
                            />
                        </div>
                    </div>

                    <div className="products-grid">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((p) => (
                                <div
                                    key={p.id}
                                    className="product-card"
                                    onClick={() => setSelectedProduct(p)}
                                >
                                    <img src={p.img} className="product-img" alt={p.name} />
                                    <p className="product-name">{p.name}</p>
                                    <p className="product-rating">{"⭐".repeat(p.rating)}</p> 
                                </div>
                            ))
                        ) : (
                            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#555', padding: '20px' }}>
                                No products found for "{searchTerm}".
                            </p>
                        )}
                    </div>

                {/* PRODUCT POPUP */}
                {selectedProduct && (
                    <div className="bottom-popup-overlay" onClick={() => setSelectedProduct(null)}>
                        <div className="bottom-popup" onClick={(e) => e.stopPropagation()}>
                            
                            <div className="popup-image-wrapper">
                                <img src={selectedProduct.img} alt={selectedProduct.name} />
                            </div>

                            <div className="popup-content">
                                <h3 className="popup-price">₱{selectedProduct.price}</h3>

                                <div className="store-row">
                                    <span className="store-badge">AAA</span>

                                    <div className="store-info">
                                        <p 
                                            className="store-name"
                                            style={{ cursor: "pointer", fontWeight: "bold" }}
                                            onClick={(e) => {
                                                e.stopPropagation(); // Iwasan ang pag-close ng popup
                                                navigate("/store", { state: { store: selectedProduct.store } });
                                            }}
                                        >
                                            {selectedProduct.store}
                                        </p>

                                        <p className="store-rate">Top Rated ⭐⭐⭐⭐</p>
                                    </div>
                                </div>

                                <p className="popup-title">{selectedProduct.name}</p>
                                <p className="popup-desc">{selectedProduct.description}</p>

                                <div className="popup-buttons">
                                    <button
                                        className="btn-chat"
                                        onClick={() => window.open("https://m.me/omnicartstore", "_blank")}
                                    >
                                        Chat Seller
                                    </button>

                                    <button className="btn-cart" onClick={handleAddToCart}>
                                        Add to Cart
                                    </button>

                                    <button className="btn-buy" onClick={handleBuyNow}>
                                        Buy Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>

            {/* CART POPUP */}
            {showCartPopup && (
                <div
                    style={{
                        position: "fixed",
                        bottom: "25px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: "#000",
                        color: "#fff",
                        padding: "14px 18px",
                        borderRadius: "12px",
                        display: "flex",
                        gap: "12px",
                        alignItems: "center",
                        zIndex: 9999,
                        fontSize: "14px",
                    }}
                >
                    +1 item added to cart

                    <button
                        onClick={() => navigate("/cart")}
                        style={{
                            background: "transparent",
                            border: "none",
                            color: "yellow",
                            cursor: "pointer",
                            fontWeight: "bold",
                        }}
                    >
                        See Details
                    </button>
                </div>
            )}

        </section>
    );
}