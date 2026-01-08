import React from 'react';
import { FaUserCircle, FaSearch } from 'react-icons/fa'; 
import { useNavigate } from 'react-router-dom'; 

import { mockOrders } from '../data/OrderData'; 

const styles = {
    // ... (Walang pagbabago sa itaas na styles)
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        minHeight: '100vh',
        padding: '20px',
        backgroundColor: '#EAEAEA', 
    },
    card: {
        width: '100%',
        maxWidth: '500px', 
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '20px',
    },
    backButton: {
        fontSize: '24px',
        marginRight: '15px',
        cursor: 'pointer',
    },
    title: {
        fontSize: '24px',
        fontWeight: 'bold',
        flexGrow: 1, 
    },
    userInfo: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '30px',
        paddingBottom: '20px',
        borderBottom: '1px solid #DDD',
    },
    userIcon: {
        fontSize: '60px',
        color: '#007AFF', 
        marginRight: '15px',
    },
    textInfo: {
        flexGrow: 1,
    },
    name: {
        fontSize: '22px',
        fontWeight: '600',
        margin: '0',
    },
    phone: {
        fontSize: '14px',
        color: '#666',
        margin: '0',
    },
    searchIcon: {
        fontSize: '20px',
        color: '#555',
        cursor: 'pointer',
    },
    balance: {
        textAlign: 'center',
        marginBottom: '30px',
    },
    amount: {
        fontSize: '48px',
        fontWeight: 'bold',
        margin: '0',
    },
    currency: {
        fontSize: '30px',
        verticalAlign: 'top',
        marginRight: '5px',
    },
    cashText: {
        fontSize: '16px',
        color: '#666',
        marginTop: '5px',
    },
    button: {
        width: '100%',
        padding: '15px',
        borderRadius: '10px',
        border: 'none',
        fontSize: '18px',
        fontWeight: '600',
        marginBottom: '15px',
        cursor: 'pointer',
        textAlign: 'center',
    },
    // <--- BINAGO DITO: TINANGGAL ANG DYNAMIC/CUSTOM BACKGROUND IMAGE --->
    trackButton: {
        backgroundColor: '#4CAF50', // Solid green color
        position: 'relative',
        overflow: 'hidden',
        height: '50px', // Binawasan ang height para mas simple
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    trackText: {
        position: 'relative', 
        zIndex: 1,
        color: 'white', 
        // Tinanggal ang dark overlay para mas luminaw ang text
        // backgroundColor: 'rgba(0,0,0,0.3)', 
        padding: '0px 0px',
        borderRadius: '5px',
    },
    // <--- BINAGO DITO: TINANGGAL ANG BACKGROUND IMAGE SA VIEW BUTTON --->
    viewButton: {
        backgroundColor: '#FCE7F6', 
        color: '#333',
        height: '50px', // Para mag-match sa Track Button
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    // <--- BINAGO DITO: TINANGGAL ANG BACKGROUND IMAGE SA CHANGE INFO BUTTON --->
    changeInfoButton: { 
        backgroundColor: '#6495ED', 
        color: 'white',
        marginTop: '0px',
        height: '50px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoutButton: {
        backgroundColor: '#6C757D', 
        color: 'white',
        marginTop: '25px',
        height: '50px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
};

const MyAccount = () => {
    // ... (Walang pagbabago sa logic)
    const navigate = useNavigate(); 
    
    const accountInfo = {
        name: "CYRIL",
        phoneNumber: "09876543211",
        omniCash: 100,
    };

    const handleBack = () => {
        navigate('/home'); 
    };

    const handleSearch = () => {
        console.log("Search button clicked");
    };

    const handleTrackOrder = () => {
        // Tiyakin na may order bago mag-navigate
        if (mockOrders.length > 0) {
            // Tiyakin na ang `TrackOrder` route ay gumagamit ng orderId
            navigate(`/track-order/${mockOrders[0].id}`); 
        } else {
            alert("Wala pang order na matra-track.");
        }
    }; 

    const handleViewOrder = () => {
        navigate('/view-orders');
    };

    const handleChangeInfo = () => {
        navigate('/change-info');
    };

    const handleLogout = () => {
        navigate("/");
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                {/* Header/Navigation */}
                <div style={styles.header}>
                    <span style={styles.backButton} onClick={handleBack}>
                        &larr;
                    </span>
                    <h1 style={styles.title}>My Account</h1>
                </div>

                {/* User Information */}
                <div style={styles.userInfo}>
                    <FaUserCircle style={styles.userIcon} />
                    <div style={styles.textInfo}>
                        <p style={styles.name}>{accountInfo.name}</p>
                        <p style={styles.phone}>{accountInfo.phoneNumber}</p>
                    </div>
                    <FaSearch style={styles.searchIcon} onClick={handleSearch} />
                </div>

                {/* Omni Cash Balance */}
                <div style={styles.balance}>
                    <p style={styles.amount}>
                        <span style={styles.currency}>₱</span>
                        {accountInfo.omniCash}
                    </p>
                    <p style={styles.cashText}>Your omni cash</p>
                </div>

                {/* Action Buttons */}
                <button style={{ ...styles.button, ...styles.trackButton }} onClick={handleTrackOrder}>
                    <span style={styles.trackText}>Track my order</span>
                </button>

                <button style={{ ...styles.button, ...styles.viewButton }} onClick={handleViewOrder}>
                    View my order
                </button>
                
                <button style={{ ...styles.button, ...styles.changeInfoButton }} onClick={handleChangeInfo}>
                    Change Information
                </button>

                <button style={{ ...styles.button, ...styles.logoutButton }} onClick={handleLogout}>
                    Log out
                </button>

            </div>
        </div>
    );
};

export default MyAccount;