// File: src/pages/LiveTrackDetails.jsx

import React, { useEffect, useState } from 'react';
import { FaArrowLeft, FaShoppingCart, FaClock } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchOrderData } from '../data/OrderData'; // <--- TAMANG PATH

// Leaflet Map Imports
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css'; 

// === LEAFLET CUSTOM MARKER FIX ===
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet/dist/images/marker-shadow.png',
});

// Inline Styles
const styles = {
    // ... (Your existing styles for LiveTrackDetails.jsx)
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
        maxWidth: '550px', 
        backgroundColor: 'white',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden', 
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        padding: '20px 30px',
        backgroundColor: '#DCDCDC', 
    },
    backButton: {
        fontSize: '24px',
        marginRight: '15px',
        cursor: 'pointer',
        color: '#333',
    },
    title: {
        fontSize: '24px',
        fontWeight: 'bold',
        margin: 0,
    },
    mapContainer: {
        height: '350px', 
        width: '100%',
        backgroundColor: '#CCC',
        position: 'relative',
    },
    driverInfoOverlay: {
        position: 'absolute',
        bottom: '0',
        width: '100%',
        backgroundColor: 'white',
        boxShadow: '0 -4px 10px rgba(0, 0, 0, 0.1)',
        padding: '15px 1px',
        zIndex: 1000, 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    driverText: {
        display: 'flex',
        alignItems: 'center',
    },
    // Ginamit ang placeholder na stable at hindi nagre-rely sa external network
    driverImage: (imageUrl) => ({ 
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        backgroundColor: '#3cb371', 
        backgroundImage: `url(${imageUrl})`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        marginRight: '10px',
        objectFit: 'cover',
        color: 'white',
        textAlign: 'center',
        lineHeight: '50px',
        fontSize: '24px',
        fontWeight: 'bold',
    }),
    driverName: {
        fontSize: '18px',
        fontWeight: 'bold',
        margin: 0,
    },
    driverRole: {
        fontSize: '14px',
        color: '#666',
        margin: 0,
    },
    chatIcon: {
        fontSize: '30px',
        color: '#FF7F50', 
        cursor: 'pointer',
    },
    detailSection: {
        padding: '20px 30px',
        borderBottom: '1px solid #EEE',
    },
    detailHeader: {
        fontSize: '20px',
        fontWeight: 'bold',
        marginBottom: '15px',
        color: '#333',
    },
    detailRow: {
        display: 'flex',
        gap: '20px',
        marginBottom: '10px',
    },
    detailItem: {
        display: 'flex',
        alignItems: 'center',
        fontSize: '16px',
        color: '#666',
    },
    detailIcon: {
        marginRight: '5px',
        color: '#333',
    },
    itemSection: {
        padding: '20px 30px',
    },
    itemHeader: {
        fontSize: '20px',
        fontWeight: 'bold',
        marginBottom: '15px',
        color: '#333',
    },
    itemImage: {
        width: '80px',
        height: '80px',
        objectFit: 'cover',
        borderRadius: '8px',
        backgroundColor: '#333', 
        backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'><rect width=\'100\' height=\'100\' fill=\'#333\'/><path d=\'M50 85 L20 60 L20 30 L80 30 L80 60 Z\' fill=\'#555\' stroke=\'#222\' stroke-width=\'2\'/><text x=\'50\' y=\'55\' font-size=\'10\' text-anchor=\'middle\' fill=\'#BBB\'>Shirt</text></svg>")',
        backgroundSize: 'cover',
    },
    mainButton: {
        width: '100%',
        padding: '15px',
        borderRadius: '0 0 10px 10px', 
        border: 'none',
        fontSize: '18px',
        fontWeight: '600',
        backgroundColor: '#003366', 
        color: 'white',
        cursor: 'pointer',
    },
};

const LiveTrackDetails = () => {
    const navigate = useNavigate();
    const { orderId } = useParams(); // KUNIN ANG ORDER ID
    const [liveData, setLiveData] = useState(null);

    useEffect(() => {
        if (orderId) {
            // Fetch data gamit ang Order ID
            const data = fetchOrderData(orderId);
            if (data) {
                // Tiyakin na may lat/lng ang data bago gamitin
                setLiveData({
                    driverName: "Albert Flores", // Mock driver name
                    driverImageUrl: "https://placehold.co/50x50/3cb371/white?text=A", // Stable placeholder
                    items: data.items,
                    timeEstimate: "29 minutes (5km)",
                    currentLat: data.currentLat || 14.4180, 
                    currentLng: data.currentLng || 121.0410,
                    destinationLat: data.destinationLat || 14.4173,
                    destinationLng: data.destinationLng || 121.0422,
                });
            }
        }
    }, [orderId]);

    if (!liveData) {
        return (
            <div style={styles.container}>
                <p>Loading Live Tracking Details for {orderId || 'Order'}...</p>
            </div>
        );
    }
    
    const driverPosition = [liveData.currentLat, liveData.currentLng];
    const destinationPosition = [liveData.destinationLat, liveData.destinationLng];
    
    const bounds = L.latLngBounds([driverPosition, destinationPosition]);

    const handleBackToHome = () => {
        navigate('/home'); 
    };

    const handleBack = () => {
        navigate(-1); 
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                
                {/* Header/Navigation */}
                <div style={styles.header}>
                    <FaArrowLeft style={styles.backButton} onClick={handleBack} />
                    <h1 style={styles.title}>Track Order</h1>
                </div>

                {/* Live Map Section */}
                <div style={styles.mapContainer}>
                    <MapContainer 
                        center={driverPosition} 
                        zoom={14} 
                        scrollWheelZoom={false} 
                        whenCreated={map => { map.fitBounds(bounds); }} 
                        style={{ height: '100%', width: '100%' }}
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        
                        {/* Driver Marker (Current Location) */}
                        <Marker position={driverPosition}>
                            <Popup>Driver: {liveData.driverName}</Popup>
                        </Marker>

                        {/* Destination Marker (You) */}
                        <Marker position={destinationPosition}>
                            <Popup>Your Location</Popup>
                        </Marker>
                           
                    </MapContainer>
                    
                    {/* Driver Info Overlay */}
                    <div style={styles.driverInfoOverlay}>
                        <div style={styles.driverText}>
                            <div style={styles.driverImage(liveData.driverImageUrl)}></div>
                            <div>
                                <p style={styles.driverName}>{liveData.driverName}</p>
                                <p style={styles.driverRole}>Delivery man</p>
                            </div>
                        </div>
                        {/* Chat Icon */}
                        <span
                            style={styles.chatIcon}
                            onClick={() =>
                                navigate(`/chat/${orderId}`, {
                                state: { manName: liveData.driverName }
                                })
                            }
                        >
                        💬
                        </span> 
                    </div>
                </div>

                {/* Details Section */}
                <div style={styles.detailSection}>
                    <p style={styles.detailHeader}>Detail</p>
                    <div style={styles.detailRow}>
                        <div style={styles.detailItem}>
                            <FaShoppingCart style={styles.detailIcon} />
                            {liveData.items} Item
                        </div>
                        <div style={styles.detailItem}>
                            <FaClock style={styles.detailIcon} />
                            {liveData.timeEstimate}
                        </div>
                    </div>
                </div>

                {/* Items Section */}
                <div style={styles.itemSection}>
                    <p style={styles.itemHeader}>Item/s</p>
                    <div style={styles.itemImage}></div>
                </div>

                {/* Main Action Button */}
                <button style={styles.mainButton} onClick={handleBackToHome}>
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default LiveTrackDetails;