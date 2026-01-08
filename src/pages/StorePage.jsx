import "./StorePage.css";
import { useLocation, useNavigate } from "react-router-dom";
import { omniProducts } from "../data/omniProducts"; 
import { useState } from "react";

export default function StorePage() {
    const { state } = useLocation();
    const navigate = useNavigate();

    const storeName = state?.store || "AAA Store";

    // --- FOLLOW STORE LOGIC ---
    // 1. State para i-track kung naka-follow na
    const [isFollowing, setIsFollowing] = useState(false); 

    // 2. Function para i-toggle ang status
    const handleFollowToggle = () => {
        setIsFollowing(!isFollowing);
        // Dito mo ilalagay ang actual logic/API call para i-save ang status
        if (!isFollowing) {
            console.log(`Following ${storeName}`);
        } else {
            console.log(`Unfollowed ${storeName}`);
        }
    };
    // -------------------------

    // CATEGORY FILTER SYSTEM 
    const [selectedType, setSelectedType] = useState("all");

    // Products originally filtered by store
    const storeProducts = omniProducts.filter(
        (item) => item.store === storeName
    );

    // Filter products by type
    const filteredProducts =
        selectedType === "all"
        ? storeProducts
        : storeProducts.filter((item) => item.type === selectedType);

    return (
        <section id="storePage">
                {/* HEADER */}
                <div className="store-header">
                    <img src="/back.png" className="store-back" alt="Back" onClick={() => navigate(-1)} />

                    <div className="store-circle">AAA</div>

                    <div className="store-name-wrap">
                        <h2>{storeName} SHOP</h2>
                        <p className="store-ratings">⭐ 4.1k ratings</p>
                    </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="store-buttons">
                    <button
                        className="store-chat"
                        onClick={() => window.open("https://m.me/omnicartstore", "_blank")}
                    >
                        Chat Seller
                    </button>
                    
                    {/* FOLLOW BUTTON IMPLEMENTATION */}
                    <button 
                        // Nagdagdag ng conditional class name
                        className={`store-follow ${isFollowing ? 'following' : ''}`} 
                        onClick={handleFollowToggle}
                    >
                        {/* Dynamic Text */}
                        {isFollowing ? 'Following' : 'Follow store'}
                    </button>
                </div>

                {/* CATEGORY FILTER BUTTONS */}
                <div className="category-row">
                    {/* FIXED: Added 'active' class for styling */}
                    <button 
                        className={selectedType === "all" ? "active" : ""}
                        onClick={() => setSelectedType("all")}
                    >
                        All
                    </button>
                    <button 
                        className={selectedType === "tshirt" ? "active" : ""}
                        onClick={() => setSelectedType("tshirt")}
                    >
                        T-Shirts
                    </button>
                    <button 
                        className={selectedType === "car" ? "active" : ""}
                        onClick={() => setSelectedType("car")}
                    >
                        Cars
                    </button>
                    <button 
                        className={selectedType === "bag" ? "active" : ""}
                        onClick={() => setSelectedType("bag")}
                    >
                        Bags
                    </button>
                    <button 
                        className={selectedType === "watch" ? "active" : ""}
                        onClick={() => setSelectedType("watch")}
                    >
                        Watches
                    </button>
                    <button 
                        className={selectedType === "decor" ? "active" : ""}
                        onClick={() => setSelectedType("decor")}
                    >
                        Decor
                    </button>
                    <button 
                        className={selectedType === "perfume" ? "active" : ""}
                        onClick={() => setSelectedType("perfume")}
                    >
                        Perfume
                    </button>
                </div>

                <h3 className="store-section-title">Choices For You</h3>

                {/* PRODUCT GRID */}
                <div className="store-grid">
                    {filteredProducts.map((p) => (
                        <div key={p.id} className="store-card">
                            <img src={p.img} className="store-prod-img" alt={p.name} />

                            <p className="store-prod-name">{p.name}</p>
                            <p className="store-prod-price">₱{p.price}</p>

                            <button className="store-add-btn">Add to Cart</button>
                        </div>
                    ))}

                    {filteredProducts.length === 0 && (
                        <p style={{ textAlign: "center", width: "100%", paddingTop: "20px" }}>
                            No products under this category.
                        </p>
                    )}
                </div>
        </section>
    );
}