export const mockOrders = [
    { 
        id: "OMN87654321", // INAYOS: Walang '#' dito
        items: 2, 
        status: "Delivery", 
        deliveryAddress: "Mexico Alabang. Subdivision 1, House 404", 
        currentStatusIndex: 1, 
        
        // Coordinates para sa Live Tracking (Sample data lang ito)
        currentLat: 14.4180, 
        currentLng: 121.0410,
        destinationLat: 14.4173, 
        destinationLng: 121.0422,
    },
    { 
        id: "OMN11223344", // INAYOS: Walang '#' dito
        items: 1, 
        status: "In Process", 
        deliveryAddress: "San Pedro, Laguna. Block 5, Lot 10", 
        currentStatusIndex: 0, 
        
        // Coordinates para sa Live Tracking (Sample)
        currentLat: 14.4180, 
        currentLng: 121.0410,
        destinationLat: 14.3430, 
        destinationLng: 121.0777,
    },
    { 
        id: "OMN99887766", // INAYOS: Walang '#' dito
        items: 3, 
        status: "Delivered", 
        deliveryAddress: "Taguig City. Unit 10C, Tower B", 
        currentStatusIndex: 2, 
        
        // Coordinates para sa Live Tracking (Sample)
        currentLat: 14.4180, 
        currentLng: 121.0410,
        destinationLat: 14.5500, 
        destinationLng: 121.0500,
    },
];

/**
 * Function para kunin ang order details gamit ang Order ID.
 * @param {string} id - Ang Order ID na hahanapin.
 * @returns {object | undefined} Ang order object o undefined kung hindi makita.
 */
export const fetchOrderData = (id) => {
    // Gumagamit ng .find() method para hanapin ang unang object na may matching id
    return mockOrders.find(order => order.id === id);
};