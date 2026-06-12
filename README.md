# BusGo - Online Bus Booking Platform

A modern, responsive bus booking website frontend inspired by RedBus and AbhiBus. Built with HTML5, CSS3, JavaScript, and Bootstrap 5.

![BusGo Banner](https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800)

## 🚀 Features

### User Features
- **Home Page** - Hero section with search form, offers carousel, popular routes
- **Bus Search** - Advanced search with filters and sorting
- **Seat Selection** - Visual seat layout with lower/upper deck
- **Booking Flow** - 3-step booking process (Seats → Details → Payment)
- **My Bookings** - View, manage, and cancel bookings
- **Offers Page** - Browse and apply discount coupons

### Bus Operator Features
- **Dashboard** - Stats, charts, and quick actions
- **Bus Management** - Add, edit, delete buses
- **Route Management** - Create and manage routes with schedules
- **Booking View** - View bookings for own buses
- **Offer Management** - Create operator-specific offers
- **Earnings** - Track revenue and transactions

### Admin Features
- **Admin Dashboard** - Platform-wide statistics
- **User Management** - View, block/unblock users
- **Operator Management** - Approve/reject operators
- **Bus Management** - View and manage all buses
- **Booking Management** - View all platform bookings
- **Offer Management** - Create and manage platform offers
- **Revenue Analytics** - Track platform revenue

## 📁 Project Structure

```
BusBooking/
├── index.html              # Home page
├── search-results.html     # Bus search results
├── booking.html            # Booking flow (seat selection, details, payment)
├── my-bookings.html        # User's booking history
├── offers.html             # Offers and discounts page
├── operator-dashboard.html # Operator panel
├── admin-dashboard.html    # Admin panel
├── css/
│   ├── style.css          # Main stylesheet
│   └── animations.css     # CSS animations
├── js/
│   ├── mock-data.js       # Mock database & API simulation
│   ├── auth.js            # Authentication module
│   ├── app.js             # Home page functionality
│   ├── search.js          # Search results functionality
│   ├── booking.js         # Booking flow logic
│   ├── offers.js          # Offers/coupon validation
│   ├── filters.js         # Filter & sort module
│   ├── operator.js        # Operator dashboard
│   └── admin.js           # Admin dashboard
└── README.md
```

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom styling with CSS variables
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Bootstrap 5** - UI components and grid system
- **Font Awesome 6** - Icons
- **Flatpickr** - Date picker
- **noUiSlider** - Price range slider

## 🎨 UI/UX Features

- Modern travel website design
- Soft color palette with gradients
- Rounded cards with shadows
- Smooth CSS animations
- Hover effects on buttons and cards
- Step progress indicator
- Responsive design (desktop, tablet, mobile)
- Loading skeletons
- Toast notifications

## 🔧 Installation & Usage

1. **Clone or Download** the project
2. **Open** `index.html` in a web browser
3. No build process or server required!

### Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| User | john@email.com | password123 |
| Operator | vrl@email.com | operator123 |
| Admin | admin@busgo.com | admin123 |

## 💾 Database Concept

The project uses mock data to simulate MongoDB database responses. In a production environment:

### MongoDB Connection (Backend Example)
```javascript
const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://username:password@cluster.mongodb.net/busgo', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});
```

### API Endpoints Structure
```
GET    /api/buses/search    - Search buses
GET    /api/buses/:id       - Get bus details
POST   /api/bookings        - Create booking
GET    /api/offers          - Get all offers
POST   /api/coupons/validate - Validate coupon
POST   /api/auth/login      - User login
POST   /api/auth/register   - User registration
```

### Collections Structure

**Users Collection**
```json
{
    "_id": "ObjectId",
    "name": "String",
    "email": "String",
    "phone": "String",
    "password": "String (hashed)",
    "role": "user | operator | admin",
    "status": "active | blocked",
    "createdAt": "Date"
}
```

**Buses Collection**
```json
{
    "_id": "ObjectId",
    "operatorId": "ObjectId",
    "busName": "String",
    "busType": "ac-sleeper | ac-seater | non-ac",
    "totalSeats": "Number",
    "amenities": ["wifi", "charging", "water"],
    "rating": "Number",
    "status": "active | inactive"
}
```

**Bookings Collection**
```json
{
    "_id": "ObjectId",
    "pnr": "String",
    "userId": "ObjectId",
    "busId": "ObjectId",
    "routeId": "ObjectId",
    "seats": ["L1", "L2"],
    "passengers": [{ "name": "", "age": 0, "gender": "" }],
    "totalAmount": "Number",
    "status": "confirmed | cancelled",
    "bookedAt": "Date"
}
```

**Offers Collection**
```json
{
    "_id": "ObjectId",
    "couponCode": "String",
    "discountType": "percentage | flat | cashback",
    "discountValue": "Number",
    "minBookingAmount": "Number",
    "maxDiscount": "Number",
    "validTill": "Date",
    "status": "active | expired"
}
```

## 🎯 Filter & Sort Features

### Filters
- Departure Time (Morning, Afternoon, Evening, Night)
- Price Range (slider)
- Bus Type (AC/Non-AC, Sleeper/Seater)
- Seat Availability
- Rating (4+, 3+)
- Amenities (WiFi, Charging, Water, Blanket)
- Operator Name

### Sorting
- Price: Low to High
- Price: High to Low
- Departure Time
- Duration
- Rating
- Seat Availability

## 🎁 Offers System

### Offer Types
- First-time user discount
- Festival/seasonal offers
- Route-specific offers
- Operator-specific offers
- Payment method cashback

### Coupon Flow
1. User enters coupon code
2. Frontend validates with mock API
3. Discount applied with animation
4. Updated total shown in summary

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Laptop: 992px - 1199px
- Tablet: 768px - 991px
- Mobile: < 768px

## 🔒 Role-Based Access

```javascript
// Role check example
if (user.role === 'operator') {
    showOperatorDashboard();
} else if (user.role === 'admin') {
    showAdminDashboard();
} else {
    showUserInterface();
}
```

## 📄 License

This project is created for educational purposes. Feel free to use it for learning, college projects, or portfolio demonstrations.

## 👨‍💻 Author

Created as a comprehensive bus booking platform frontend demonstration.

---

**Note:** This is a frontend-only implementation. For a complete production application, you would need to implement:
- Backend server (Node.js/Express recommended)
- MongoDB database
- JWT authentication
- Payment gateway integration
- Email/SMS notifications
- Real-time seat availability
