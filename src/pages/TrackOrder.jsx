import React, { useEffect, useState } from 'react';
import { FaArrowLeft, FaCheckCircle, FaShippingFast } from 'react-icons/fa';
import { BsBoxSeamFill } from 'react-icons/bs'; 
import { IoChatbubbleEllipsesSharp } from 'react-icons/io5'; // Icon para sa Chat
import { useNavigate, useParams } from 'react-router-dom';
import { fetchOrderData } from '../data/OrderData'; 

// Leaflet Map Imports at Fixes
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css'; 

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const styles = {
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
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '25px',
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
    orderIdSection: {
        marginBottom: '30px',
        borderBottom: '1px solid #EEE',
        paddingBottom: '15px',
    },
    orderIdText: {
        fontSize: '14px',
        color: '#666',
        margin: 0,
    },
    orderId: {
        fontSize: '18px',
        fontWeight: '500',
        margin: '5px 0 0 0',
    },
    timelineTitle: {
        fontSize: '22px',
        fontWeight: 'bold',
        marginBottom: '20px',
    },
    timelineContainer: {
        position: 'relative',
        paddingLeft: '25px', 
        marginBottom: '30px',
    },
    timelineItem: {
        display: 'flex',
        marginBottom: '20px',
        alignItems: 'flex-start',
        position: 'relative',
    },
    statusIcon: {
        fontSize: '28px',
        position: 'absolute',
        left: '-15px',
        top: '0',
    },
    verticalLine: {
        position: 'absolute',
        left: '0',
        top: '10px',
        bottom: '25px',
        width: '2px',
        backgroundColor: '#DDD',
        zIndex: 0,
    },
    statusContent: {
        marginLeft: '15px',
        paddingTop: '3px',
    },
    statusHeader: (isActive) => ({
        fontSize: '18px',
        fontWeight: '600',
        color: isActive ? '#4CAF50' : '#333', 
        margin: 0,
    }),
    statusBody: {
        fontSize: '14px',
        color: '#666',
        marginTop: '5px',
    },
    mapWrapper: {
        height: '300px', 
        borderRadius: '10px',
        overflow: 'hidden',
        marginBottom: '15px',
    },
    addressBold: {
        fontSize: '16px',
        fontWeight: '500',
        color: '#333',
        margin: 0,
    },
    // DELIVERY MAN STYLES
    deliveryManSection: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '15px 0',
        borderTop: '1px solid #EEE',
        marginTop: '20px',
    },
    manProfile: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
    },
    avatar: {
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        backgroundColor: '#DDD',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '20px',
        fontWeight: 'bold',
        overflow: 'hidden',
    },
    manName: {
        fontSize: '18px',
        fontWeight: 'bold',
        margin: 0,
    },
    manRole: {
        fontSize: '14px',
        color: '#888',
        margin: 0,
    },
    chatButton: {
        backgroundColor: '#2B5797',
        color: 'white',
        border: 'none',
        padding: '12px',
        borderRadius: '8px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    },
    mainButton: {
        width: '100%',
        padding: '15px',
        borderRadius: '10px',
        border: 'none',
        fontSize: '18px',
        fontWeight: '600',
        backgroundColor: '#003366', 
        color: 'white',
        marginTop: '20px',
        cursor: 'pointer',
    },
};

const TrackOrder = () => {
    const navigate = useNavigate();
    const { orderId } = useParams(); 
    const [orderData, setOrderData] = useState(null);

    useEffect(() => {
        if (orderId) {
            const data = fetchOrderData(orderId);
            setOrderData(data);
        }
    }, [orderId]);

    if (!orderData) {
        return <div style={styles.container}>Loading order details for {orderId || 'Order'}...</div>;
    }

    const timelineSteps = [
        { title: "In Process", description: "Process your order" },
        { title: "Delivery", description: "Your order is already on its way" },
        { title: "Order Receive", description: "Receive your order right now" },
    ];

    const position = [orderData.destinationLat, orderData.destinationLng]; 

    const handleBack = () => {
        navigate(-1); 
    };

    const handleTrackOrder = () => {
        navigate(`/live-track-details/${orderData.id}`);
    };

    // NAVIGATE SA CHAT PAGE
    const handleChatNavigate = () => {
        // I-pasa ang pangalan ng delivery man sa state para display sa Chat Page
        navigate(`/chat/${orderData.id}`, { state: { manName: "Albert Flores" } });
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                {/* Header */}
                <div style={styles.header}>
                    <FaArrowLeft style={styles.backButton} onClick={handleBack} />
                    <h1 style={styles.title}>Track Order</h1>
                </div>

                {/* Order ID */}
                <div style={styles.orderIdSection}>
                    <p style={styles.orderIdText}>Order ID</p>
                    <p style={styles.orderId}>#{orderData.id}</p>
                </div>

                {/* Timeline */}
                <h2 style={styles.timelineTitle}>Time line</h2>
                <div style={styles.timelineContainer}>
                    <div style={styles.verticalLine}></div> 
                    {timelineSteps.map((step, index) => {
                        const isActive = index <= orderData.currentStatusIndex;
                        let IconComponent;
                        if (index === 0) IconComponent = FaCheckCircle; 
                        else if (index === 1) IconComponent = FaShippingFast; 
                        else IconComponent = BsBoxSeamFill; 

                        return (
                            <div key={index} style={{
                                ...styles.timelineItem, 
                                marginBottom: index === timelineSteps.length - 1 ? '0' : '20px'
                            }}>
                                <IconComponent 
                                    style={{
                                        ...styles.statusIcon,
                                        color: isActive ? '#4CAF50' : '#A9A9A9', 
                                        zIndex: 1, 
                                    }} 
                                />
                                <div style={styles.statusContent}>
                                    <p style={styles.statusHeader(isActive)}>{step.title}</p>
                                    <p style={styles.statusBody}>{step.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Map & Address */}
                <h2 style={styles.timelineTitle}>Delivery Address</h2>
                <div style={styles.mapWrapper}> 
                    <MapContainer 
                        center={position} 
                        zoom={14} 
                        scrollWheelZoom={false} 
                        style={{ height: '100%', width: '100%' }} 
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={position}>
                            <Popup>Delivery Address: <br /> {orderData.deliveryAddress}</Popup>
                        </Marker>
                    </MapContainer>
                </div>
                <p style={styles.addressBold}>{orderData.deliveryAddress}</p>

                {/* DELIVERY MAN SECTION - BAGONG ADDED */}
                <div style={styles.deliveryManSection}>
                    <div style={styles.manProfile}>
                        <div style={styles.avatar}>
                            {/* Pwede mong palitan ng <img> tag kung may image URL ka */}
                            AF
                        </div>
                        <div>
                            <p style={styles.manName}>Albert Flores</p>
                            <p style={styles.manRole}>Delivery man</p>
                        </div>
                    </div>
                    
                    {/* CHAT ICON BUTTON */}
                    <button style={styles.chatButton} onClick={handleChatNavigate}>
                        <IoChatbubbleEllipsesSharp size={22} />
                    </button>
                </div>

                {/* Main Action Button */}
                <button 
                    style={styles.mainButton} 
                    onClick={handleTrackOrder}
                    disabled={orderData.currentStatusIndex === 2} 
                >
                    {orderData.currentStatusIndex === 2 ? 'Order Delivered' : 'Track live location'}
                </button>
            </div>
        </div>
    );
};

export default TrackOrder;