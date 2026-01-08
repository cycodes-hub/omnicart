import React from 'react';
import { FaArrowLeft, FaBox, FaShippingFast, FaCheck } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { mockOrders } from '../data/OrderData'; 

const styles = {
    // ... (Your existing styles)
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
        backgroundColor: 'white',
        borderBottom: '1px solid #EEE',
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
    orderList: {
        padding: '20px 0',
    },
    orderItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 30px',
        borderBottom: '1px solid #F0F0F0',
        cursor: 'pointer',
    },
    orderInfo: {
        flexGrow: 1,
    },
    orderID: {
        fontWeight: 'bold',
        fontSize: '16px',
        margin: 0,
    },
    orderStatusText: (status) => {
        let color = '#666';
        if (status === "Delivery") color = '#FFA500';
        if (status === "In Process") color = '#4CAF50';
        if (status === "Delivered") color = '#007AFF';
        return {
            fontSize: '14px',
            color: color,
            marginTop: '5px',
            display: 'flex',
            alignItems: 'center',
        };
    },
    trackButton: {
        backgroundColor: '#003366',
        color: 'white',
        padding: '8px 12px',
        borderRadius: '5px',
        fontSize: '14px',
    }
};

const ViewOrders = () => {
    const navigate = useNavigate();
    const orders = mockOrders; 

    const handleBack = () => {
        navigate(-1); 
    };

    const handleTrackOrder = (orderId) => {
        navigate(`/track-order/${orderId}`); 
    };

    const getStatusIcon = (status) => {
        if (status === "Delivery") return <FaShippingFast style={{marginRight: '5px'}}/>;
        if (status === "In Process") return <FaBox style={{marginRight: '5px'}}/>;
        if (status === "Delivered") return <FaCheck style={{marginRight: '5px'}}/>;
        return <FaBox style={{marginRight: '5px'}}/>;
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <FaArrowLeft style={styles.backButton} onClick={handleBack} />
                    <h1 style={styles.title}>My Orders</h1>
                </div>

                <div style={styles.orderList}>
                    {orders.length === 0 ? (
                        <p style={{textAlign: 'center', color: '#666', padding: '20px'}}>Wala kang nakalistang order.</p>
                    ) : (
                        orders.map((order) => (
                            <div 
                                key={order.id} 
                                style={styles.orderItem} 
                                onClick={() => handleTrackOrder(order.id)}
                            >
                                <div style={styles.orderInfo}>
                                    {/* FIXED: Idinagdag ang '#' sa display lang */}
                                    <p style={styles.orderID}>#{order.id}</p>
                                    <p style={styles.orderStatusText(order.status)}>
                                        {getStatusIcon(order.status)} 
                                        {order.status} ({order.items} items)
                                    </p>
                                </div>
                                <span style={styles.trackButton}>Track &gt;</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default ViewOrders;