/* ========================================
   BusGo - Mock Data & API Simulation
   Simulates MongoDB Database Responses
   ======================================== */

/**
 * DATABASE CONNECTION CONCEPT
 * 
 * In a real application, this data would be fetched from MongoDB Atlas.
 * The frontend would make API calls to a backend server (Node.js/Express)
 * which would then query MongoDB using Mongoose.
 * 
 * Example MongoDB connection (Backend):
 * 
 * const mongoose = require('mongoose');
 * mongoose.connect('mongodb+srv://username:password@cluster.mongodb.net/busgo', {
 *     useNewUrlParser: true,
 *     useUnifiedTopology: true
 * });
 * 
 * Example API endpoint (Backend):
 * 
 * app.get('/api/buses', async (req, res) => {
 *     const buses = await Bus.find(req.query);
 *     res.json(buses);
 * });
 */

// ----------------------------------------
// Users Collection
// ----------------------------------------
const mockUsers = [
    {
        _id: "usr_001",
        name: "John Doe",
        email: "john@email.com",
        phone: "+91 98765 43210",
        password: "password123", // In real app, this would be hashed
        role: "user",
        createdAt: "2024-11-15T10:00:00Z",
        bookings: ["bkg_001", "bkg_002"]
    },
    {
        _id: "usr_002",
        name: "Jane Smith",
        email: "jane@email.com",
        phone: "+91 98765 43211",
        password: "password123",
        role: "user",
        createdAt: "2024-11-18T10:00:00Z",
        bookings: ["bkg_003"]
    },
    {
        _id: "opr_001",
        name: "VRL Travels",
        email: "vrl@email.com",
        phone: "+91 98765 00001",
        password: "operator123",
        role: "operator",
        status: "approved",
        createdAt: "2024-01-01T10:00:00Z",
        buses: ["bus_001", "bus_002"]
    },
    {
        _id: "adm_001",
        name: "Admin User",
        email: "admin@busgo.com",
        phone: "+91 98765 99999",
        password: "admin123",
        role: "admin",
        createdAt: "2024-01-01T00:00:00Z"
    }
];

// ----------------------------------------
// Buses Collection
// ----------------------------------------
const mockBuses = [
    {
        _id: "bus_001",
        operatorId: "opr_001",
        operatorName: "VRL Travels",
        busName: "VRL Express 101",
        busType: "ac-sleeper",
        busTypeDisplay: "AC Sleeper",
        registrationNumber: "MH-01-AB-1234",
        totalSeats: 36,
        amenities: ["wifi", "charging", "water", "blanket"],
        rating: 4.5,
        reviewCount: 245,
        status: "active",
        createdAt: "2024-01-15T10:00:00Z"
    },
    {
        _id: "bus_002",
        operatorId: "opr_001",
        operatorName: "VRL Travels",
        busName: "VRL Express 102",
        busType: "ac-seater",
        busTypeDisplay: "AC Seater",
        registrationNumber: "MH-01-CD-5678",
        totalSeats: 45,
        amenities: ["wifi", "charging"],
        rating: 4.3,
        reviewCount: 189,
        status: "active",
        createdAt: "2024-02-10T10:00:00Z"
    },
    {
        _id: "bus_003",
        operatorId: "opr_002",
        operatorName: "SRS Travels",
        busName: "SRS Luxury",
        busType: "ac-sleeper",
        busTypeDisplay: "AC Sleeper",
        registrationNumber: "KA-01-MN-9876",
        totalSeats: 30,
        amenities: ["wifi", "charging", "water", "blanket", "tv"],
        rating: 4.7,
        reviewCount: 312,
        status: "active",
        createdAt: "2024-01-20T10:00:00Z"
    },
    {
        _id: "bus_004",
        operatorId: "opr_003",
        operatorName: "Orange Travels",
        busName: "Orange Express",
        busType: "non-ac-seater",
        busTypeDisplay: "Non-AC Seater",
        registrationNumber: "AP-01-XY-5432",
        totalSeats: 50,
        amenities: ["water"],
        rating: 3.9,
        reviewCount: 156,
        status: "active",
        createdAt: "2024-03-01T10:00:00Z"
    }
];

// ----------------------------------------
// Routes/Schedules Collection
// ----------------------------------------
const mockRoutes = [
    {
        _id: "route_001",
        busId: "bus_001",
        operatorId: "opr_001",
        fromCity: "mumbai",
        fromCityDisplay: "Mumbai",
        toCity: "pune",
        toCityDisplay: "Pune",
        departureTime: "21:00",
        arrivalTime: "03:30",
        duration: "6h 30m",
        durationMinutes: 390,
        price: 625,
        operatingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        status: "active"
    },
    {
        _id: "route_002",
        busId: "bus_002",
        operatorId: "opr_001",
        fromCity: "mumbai",
        fromCityDisplay: "Mumbai",
        toCity: "pune",
        toCityDisplay: "Pune",
        departureTime: "06:00",
        arrivalTime: "11:30",
        duration: "5h 30m",
        durationMinutes: 330,
        price: 550,
        operatingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        status: "active"
    },
    {
        _id: "route_003",
        busId: "bus_003",
        operatorId: "opr_002",
        fromCity: "mumbai",
        fromCityDisplay: "Mumbai",
        toCity: "pune",
        toCityDisplay: "Pune",
        departureTime: "22:30",
        arrivalTime: "05:00",
        duration: "6h 30m",
        durationMinutes: 390,
        price: 750,
        operatingDays: ["Mon", "Wed", "Fri", "Sun"],
        status: "active"
    },
    {
        _id: "route_004",
        busId: "bus_004",
        operatorId: "opr_003",
        fromCity: "mumbai",
        fromCityDisplay: "Mumbai",
        toCity: "pune",
        toCityDisplay: "Pune",
        departureTime: "14:00",
        arrivalTime: "20:30",
        duration: "6h 30m",
        durationMinutes: 390,
        price: 350,
        operatingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        status: "active"
    },
    {
        _id: "route_005",
        busId: "bus_001",
        operatorId: "opr_001",
        fromCity: "delhi",
        fromCityDisplay: "Delhi",
        toCity: "jaipur",
        toCityDisplay: "Jaipur",
        departureTime: "06:00",
        arrivalTime: "11:30",
        duration: "5h 30m",
        durationMinutes: 330,
        price: 599,
        operatingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        status: "active"
    },
    {
        _id: "route_006",
        busId: "bus_003",
        operatorId: "opr_002",
        fromCity: "bangalore",
        fromCityDisplay: "Bangalore",
        toCity: "chennai",
        toCityDisplay: "Chennai",
        departureTime: "22:00",
        arrivalTime: "05:30",
        duration: "7h 30m",
        durationMinutes: 450,
        price: 749,
        operatingDays: ["Daily"],
        status: "active"
    }
];

// ----------------------------------------
// Bookings Collection
// ----------------------------------------
const mockBookings = [
    {
        _id: "bkg_001",
        pnr: "BG123456789",
        userId: "usr_001",
        userName: "John Doe",
        routeId: "route_001",
        busId: "bus_001",
        operatorId: "opr_001",
        fromCity: "Mumbai",
        toCity: "Pune",
        travelDate: "2024-12-25",
        departureTime: "21:00",
        arrivalTime: "03:30",
        busName: "VRL Travels",
        busType: "AC Sleeper",
        seats: ["L5", "L6"],
        passengers: [
            { name: "John Doe", age: 28, gender: "male", seat: "L5" },
            { name: "Jane Doe", age: 26, gender: "female", seat: "L6" }
        ],
        baseFare: 1250,
        taxes: 125,
        discount: 125,
        couponCode: "FIRSTBUS",
        totalAmount: 1250,
        paymentMethod: "upi",
        status: "confirmed",
        bookedAt: "2024-12-20T15:30:00Z"
    },
    {
        _id: "bkg_002",
        pnr: "BG987654321",
        userId: "usr_001",
        userName: "John Doe",
        routeId: "route_005",
        busId: "bus_002",
        operatorId: "opr_001",
        fromCity: "Delhi",
        toCity: "Jaipur",
        travelDate: "2024-12-28",
        departureTime: "06:00",
        arrivalTime: "11:30",
        busName: "SRS Travels",
        busType: "AC Seater",
        seats: ["L12"],
        passengers: [
            { name: "John Doe", age: 28, gender: "male", seat: "L12" }
        ],
        baseFare: 599,
        taxes: 60,
        discount: 0,
        couponCode: null,
        totalAmount: 659,
        paymentMethod: "card",
        status: "confirmed",
        bookedAt: "2024-12-21T10:00:00Z"
    }
];

// ----------------------------------------
// Offers/Coupons Collection
// ----------------------------------------
const mockOffers = [
    {
        _id: "offer_001",
        couponCode: "FIRSTBUS",
        title: "First Time User Discount",
        description: "Get ₹150 off on your first bus booking!",
        discountType: "flat",
        discountValue: 150,
        minBookingAmount: 500,
        maxDiscount: 150,
        offerType: "first-time",
        validFrom: "2024-01-01",
        validTill: "2025-01-31",
        usageLimit: 10000,
        usedCount: 2456,
        applicableTo: "all",
        operatorId: null,
        routeId: null,
        status: "active",
        terms: ["Valid for new users only", "Min. booking ₹500", "One time use per user"]
    },
    {
        _id: "offer_002",
        couponCode: "WINTER20",
        title: "Winter Special",
        description: "20% off on all AC buses",
        discountType: "percentage",
        discountValue: 20,
        minBookingAmount: 400,
        maxDiscount: 200,
        offerType: "festival",
        validFrom: "2024-12-01",
        validTill: "2025-02-28",
        usageLimit: 5000,
        usedCount: 1890,
        applicableTo: "busType",
        busTypes: ["ac-sleeper", "ac-seater"],
        status: "active",
        terms: ["Valid on AC buses only", "Max discount ₹200", "Can be used multiple times"]
    },
    {
        _id: "offer_003",
        couponCode: "UPIPAY100",
        title: "UPI Cashback",
        description: "Get ₹100 cashback on UPI payments",
        discountType: "cashback",
        discountValue: 100,
        minBookingAmount: 400,
        maxDiscount: 100,
        offerType: "payment",
        validFrom: "2024-12-20",
        validTill: "2024-12-31",
        usageLimit: 1000,
        usedCount: 567,
        applicableTo: "paymentMethod",
        paymentMethods: ["upi"],
        status: "active",
        terms: ["Valid on UPI payments only", "Cashback within 24 hours"]
    },
    {
        _id: "offer_004",
        couponCode: "MUMBAI75",
        title: "Mumbai Routes Special",
        description: "₹75 off on Mumbai routes",
        discountType: "flat",
        discountValue: 75,
        minBookingAmount: 300,
        maxDiscount: 75,
        offerType: "route",
        validFrom: "2024-12-01",
        validTill: "2025-01-31",
        usageLimit: 3000,
        usedCount: 890,
        applicableTo: "route",
        routes: ["mumbai"],
        status: "active",
        terms: ["Valid on routes from/to Mumbai"]
    },
    {
        _id: "offer_005",
        couponCode: "VRL15",
        title: "VRL Travels Exclusive",
        description: "15% off on VRL Travels",
        discountType: "percentage",
        discountValue: 15,
        minBookingAmount: 400,
        maxDiscount: 150,
        offerType: "operator",
        validFrom: "2024-12-01",
        validTill: "2025-02-15",
        usageLimit: 2000,
        usedCount: 456,
        applicableTo: "operator",
        operatorId: "opr_001",
        status: "active",
        terms: ["Valid on VRL Travels buses only"]
    },
    {
        _id: "offer_006",
        couponCode: "NEWYEAR200",
        title: "New Year Celebration",
        description: "₹200 off on New Year bookings",
        discountType: "flat",
        discountValue: 200,
        minBookingAmount: 800,
        maxDiscount: 200,
        offerType: "festival",
        validFrom: "2024-12-25",
        validTill: "2025-01-05",
        usageLimit: 5000,
        usedCount: 2340,
        applicableTo: "all",
        status: "active",
        terms: ["Min. booking ₹800", "Valid for travel between 25 Dec - 5 Jan"]
    },
    {
        _id: "offer_007",
        couponCode: "SAVE50",
        title: "Flat ₹50 Off",
        description: "Flat ₹50 off on any booking",
        discountType: "flat",
        discountValue: 50,
        minBookingAmount: 200,
        maxDiscount: 50,
        offerType: "general",
        validFrom: "2024-01-01",
        validTill: "2025-12-31",
        usageLimit: 100000,
        usedCount: 45678,
        applicableTo: "all",
        status: "active",
        terms: ["Valid on all bookings", "Min. booking ₹200"]
    },
    {
        _id: "offer_008",
        couponCode: "WELCOME100",
        title: "Welcome Bonus",
        description: "₹100 off for new users",
        discountType: "flat",
        discountValue: 100,
        minBookingAmount: 400,
        maxDiscount: 100,
        offerType: "first-time",
        validFrom: "2024-01-01",
        validTill: "2025-12-31",
        usageLimit: 50000,
        usedCount: 12345,
        applicableTo: "all",
        status: "active",
        terms: ["Valid for first booking only"]
    }
];

// ----------------------------------------
// Seat Availability (Dynamic)
// ----------------------------------------
function generateSeatLayout(busType, totalSeats) {
    const seats = [];
    const bookedSeats = ['L3', 'L7', 'L12', 'U2', 'U5', 'U8']; // Sample booked seats
    const ladiesSeats = ['L4', 'L8', 'U4'];
    
    const isSleeperBus = busType.includes('sleeper');
    const seatsPerRow = isSleeperBus ? 3 : 4;
    const rows = Math.ceil(totalSeats / seatsPerRow);
    
    for (let deck = 0; deck < 2; deck++) {
        const deckPrefix = deck === 0 ? 'L' : 'U';
        const deckSeats = Math.floor(totalSeats / 2);
        
        for (let i = 1; i <= deckSeats; i++) {
            const seatNumber = `${deckPrefix}${i}`;
            let status = 'available';
            
            if (bookedSeats.includes(seatNumber)) {
                status = 'booked';
            } else if (ladiesSeats.includes(seatNumber)) {
                status = 'ladies';
            }
            
            seats.push({
                seatNumber,
                deck: deck === 0 ? 'lower' : 'upper',
                status,
                price: busType.includes('sleeper') ? 750 : 625
            });
        }
    }
    
    return seats;
}

// ----------------------------------------
// Mock API Functions
// ----------------------------------------

/**
 * Simulate API call to search buses
 * In real app: GET /api/buses/search?from=mumbai&to=pune&date=2024-12-25
 */
async function searchBuses(from, to, date) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const results = [];
    
    mockRoutes.forEach(route => {
        if (route.fromCity === from && route.toCity === to && route.status === 'active') {
            const bus = mockBuses.find(b => b._id === route.busId);
            if (bus) {
                results.push({
                    routeId: route._id,
                    busId: bus._id,
                    operatorId: bus.operatorId,
                    operatorName: bus.operatorName,
                    busName: bus.busName,
                    busType: bus.busType,
                    busTypeDisplay: bus.busTypeDisplay,
                    fromCity: route.fromCityDisplay,
                    toCity: route.toCityDisplay,
                    departureTime: route.departureTime,
                    arrivalTime: route.arrivalTime,
                    duration: route.duration,
                    durationMinutes: route.durationMinutes,
                    price: route.price,
                    rating: bus.rating,
                    reviewCount: bus.reviewCount,
                    amenities: bus.amenities,
                    availableSeats: Math.floor(Math.random() * 20) + 5,
                    totalSeats: bus.totalSeats,
                    travelDate: date
                });
            }
        }
    });
    
    return results;
}

/**
 * Simulate API call to get bus details with seat layout
 * In real app: GET /api/buses/:busId/seats?date=2024-12-25
 */
async function getBusDetails(busId, routeId, date) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const bus = mockBuses.find(b => b._id === busId);
    const route = mockRoutes.find(r => r._id === routeId);
    
    if (!bus || !route) return null;
    
    return {
        ...bus,
        route: route,
        seats: generateSeatLayout(bus.busType, bus.totalSeats),
        travelDate: date
    };
}

/**
 * Simulate API call to validate coupon
 * In real app: POST /api/coupons/validate
 */
async function validateCoupon(couponCode, bookingAmount, userId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const offer = mockOffers.find(
        o => o.couponCode.toUpperCase() === couponCode.toUpperCase() && o.status === 'active'
    );
    
    if (!offer) {
        return { valid: false, message: 'Invalid coupon code' };
    }
    
    const today = new Date();
    const validTill = new Date(offer.validTill);
    
    if (today > validTill) {
        return { valid: false, message: 'Coupon has expired' };
    }
    
    if (bookingAmount < offer.minBookingAmount) {
        return { valid: false, message: `Minimum booking amount is ₹${offer.minBookingAmount}` };
    }
    
    if (offer.usedCount >= offer.usageLimit) {
        return { valid: false, message: 'Coupon usage limit reached' };
    }
    
    let discount = 0;
    if (offer.discountType === 'percentage') {
        discount = Math.min((bookingAmount * offer.discountValue) / 100, offer.maxDiscount);
    } else {
        discount = Math.min(offer.discountValue, offer.maxDiscount);
    }
    
    return {
        valid: true,
        offer: offer,
        discount: Math.round(discount),
        message: `₹${Math.round(discount)} discount applied!`
    };
}

/**
 * Simulate API call to get all offers
 * In real app: GET /api/offers
 */
async function getAllOffers() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockOffers.filter(o => o.status === 'active');
}

/**
 * Simulate API call to create booking
 * In real app: POST /api/bookings
 */
async function createBooking(bookingData) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const pnr = 'BG' + Date.now().toString().slice(-9);
    
    return {
        success: true,
        booking: {
            _id: 'bkg_' + Date.now(),
            pnr: pnr,
            ...bookingData,
            status: 'confirmed',
            bookedAt: new Date().toISOString()
        }
    };
}

/**
 * Simulate API call for user login
 * In real app: POST /api/auth/login
 */
async function loginUser(email, password, role) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = mockUsers.find(
        u => u.email === email && u.password === password && u.role === role
    );
    
    if (!user) {
        return { success: false, message: 'Invalid credentials' };
    }
    
    // In real app, would return JWT token
    return {
        success: true,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        token: 'mock_jwt_token_' + Date.now()
    };
}

/**
 * Simulate API call for user registration
 * In real app: POST /api/auth/register
 */
async function registerUser(userData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const existingUser = mockUsers.find(u => u.email === userData.email);
    
    if (existingUser) {
        return { success: false, message: 'Email already registered' };
    }
    
    const newUser = {
        _id: 'usr_' + Date.now(),
        ...userData,
        createdAt: new Date().toISOString(),
        bookings: []
    };
    
    mockUsers.push(newUser);
    
    return {
        success: true,
        user: {
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        }
    };
}

// Export for use in other files
window.MockAPI = {
    searchBuses,
    getBusDetails,
    validateCoupon,
    getAllOffers,
    createBooking,
    loginUser,
    registerUser,
    mockBuses,
    mockRoutes,
    mockOffers,
    mockBookings,
    mockUsers
};
