import React, { useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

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
        marginBottom: '30px',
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
    formGroup: {
        marginBottom: '20px',
    },
    label: {
        display: 'block',
        fontSize: '14px',
        fontWeight: '600',
        marginBottom: '5px',
        color: '#555',
    },
    input: {
        width: '100%',
        padding: '12px',
        borderRadius: '8px',
        border: '1px solid #CCC',
        fontSize: '16px',
        boxSizing: 'border-box',
    },
    saveButton: {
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

const ChangeInfo = () => {
    const navigate = useNavigate();
    // Sample state para sa user data
    const [userData, setUserData] = useState({
        name: 'CYRIL',
        phone: '09876543211',
        address: 'Mexico Alabang. Subdivision 1, House 404', 
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        // Dito mo ilalagay ang API call para i-update ang user data sa backend
        alert('Information updated successfully!');
        console.log('New Data:', userData);
        navigate(-1); // Babalik sa My Account page pagkatapos mag-save
    };

    const handleBack = () => {
        navigate(-1); 
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <FaArrowLeft style={styles.backButton} onClick={handleBack} />
                    <h1 style={styles.title}>Change Information</h1>
                </div>

                <form onSubmit={handleSave}>
                    <div style={styles.formGroup}>
                        <label style={styles.label} htmlFor="name">Full Name</label>
                        <input
                            style={styles.input}
                            type="text"
                            id="name"
                            name="name"
                            value={userData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div style={styles.formGroup}>
                        <label style={styles.label} htmlFor="phone">Phone Number</label>
                        <input
                            style={styles.input}
                            type="tel"
                            id="phone"
                            name="phone"
                            value={userData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div style={styles.formGroup}>
                        <label style={styles.label} htmlFor="address">Delivery Address</label>
                        <textarea
                            style={{ ...styles.input, height: '80px' }}
                            id="address"
                            name="address"
                            value={userData.address}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    {/* Maaari ka ring magdagdag ng password change field dito */}

                    <button type="submit" style={styles.saveButton}>
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChangeInfo;