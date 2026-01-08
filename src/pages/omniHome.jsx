// --- src/pages/Home.jsx (Final Structure) ---

import React from "react";
import { useNavigate } from "react-router-dom";
import "./omniHome.css"; 

import logo from "/omniLogo.PNG";
import banner from "/Capture.PNG";
import fb from "/communication.png";
import twitter from "/twitter.png";
import tiktok from "/Tiktok.png";

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-wrapper">
            
            <div className="home-section-header">
                <div className="home-content-wrapper">
                    <div className="home-top">
                        {/* Logo at Brand Name */}
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <img src={logo} alt="omniCart Logo" className="home-logo" />
                            <span className="home-brand">omniCart</span>
                        </div>
                        <span className="home-text">Home</span>
                    </div>
                </div>
            </div>


            <div className="home-section-hero">
                <div className="home-content-wrapper">
                    
                    <p className="home-welcome">
                        Welcome to omniCart <br />
                        - your all-in-one <br />
                        shopping platform
                    </p>

                    {/* BANNER / HERO IMAGE */}
                    <img src={banner} className="home-banner-img" alt="omniCart Banner" />
                    
                    {/* 3. CALL TO ACTION (CTA) */}
                    <div className="home-account-row">
                        <a className="home-account-link" href="/my-account">
                            Account
                        </a>

                        <button 
                            className="home-order-btn"
                            onClick={() => navigate("/products")}
                        >
                            <img src="/carts.png" className="cart-icon" alt="cart icon" />
                            start ordering
                        </button>
                    </div>
                </div>
            </div>

            {/* 4. FOOTER / SOCIAL SECTION - Full Width Background */}
            <div className="home-section-footer">
                <div className="home-content-wrapper">
                    <h2 className="home-visit-title">Also Visit</h2>

                    <div className="home-social-box">
                        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                            <img src={fb} className="home-icon" alt="Facebook" />
                        </a>
                        <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
                            <img src={twitter} className="home-icon" alt="Twitter" />
                        </a>
                        <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer">
                            <img src={tiktok} className="home-icon" alt="TikTok" />
                        </a>
                    </div>
                </div>
            </div>
            
        </div>
    );
};

export default Home;