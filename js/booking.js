/* ========================================
   BusGo - Booking Flow Module
   Seat Selection, Passenger Details, Payment
   ======================================== */

// ----------------------------------------
// State
// ----------------------------------------
let bookingState = {
    busDetails: null,
    selectedSeats: [],
    passengers: [],
    baseFare: 0,
    taxes: 0,
    discount: 0,
    appliedCoupon: null,
    totalAmount: 0,
    paymentMethod: 'upi'
};

// ----------------------------------------
// Initialize on DOM Load
// ----------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    initializeBooking();
    initializePaymentMethods();
    loadAvailableCoupons();
});

// ----------------------------------------
// Initialize Booking
// ----------------------------------------
async function initializeBooking() {
    const urlParams = new URLSearchParams(window.location.search);
    const routeId = urlParams.get('routeId');
    const busId = urlParams.get('busId');
    const date = urlParams.get('date');
    const passengers = parseInt(urlParams.get('passengers')) || 1;
    
    if (!routeId || !busId) {
        showToast('Invalid booking request', 'danger');
        setTimeout(() => window.location.href = 'index.html', 2000);
        return;
    }
    
    try {
        bookingState.busDetails = await MockAPI.getBusDetails(busId, routeId, date);
        
        if (!bookingState.busDetails) {
            showToast('Bus not found', 'danger');
            return;
        }
        
        updateBusInfoDisplay();
        generateSeatLayout();
        updateBookingSummary();
        
    } catch (error) {
        console.error('Error loading booking:', error);
        showToast('Error loading booking details', 'danger');
    }
}

// ----------------------------------------
// Update Bus Info Display
// ----------------------------------------
function updateBusInfoDisplay() {
    const bus = bookingState.busDetails;
    const route = bus.route;
    
    // Header Info
    document.getElementById('busNameDisplay').textContent = bus.operatorName;
    document.getElementById('busTypeDisplay').textContent = bus.busTypeDisplay;
    document.getElementById('departureTimeDisplay').textContent = route.departureTime;
    document.getElementById('arrivalTimeDisplay').textContent = route.arrivalTime;
    document.getElementById('fromCityDisplay').textContent = route.fromCityDisplay;
    document.getElementById('toCityDisplay').textContent = route.toCityDisplay;
    document.getElementById('durationDisplay').textContent = route.duration;
    document.getElementById('ratingDisplay').textContent = bus.rating;
    
    // Summary
    document.getElementById('summaryFrom').textContent = route.fromCityDisplay;
    document.getElementById('summaryTo').textContent = route.toCityDisplay;
    document.getElementById('summaryDate').textContent = formatDisplayDate(bus.travelDate);
    document.getElementById('summaryBusName').textContent = bus.operatorName;
    document.getElementById('summaryBusType').textContent = bus.busTypeDisplay;
    document.getElementById('summaryTime').textContent = `${route.departureTime} - ${route.arrivalTime}`;
}

function formatDisplayDate(dateStr) {
    const date = new Date(dateStr);
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

// ----------------------------------------
// Generate Seat Layout
// ----------------------------------------
function generateSeatLayout() {
    const seats = bookingState.busDetails.seats;
    const lowerDeck = document.getElementById('lowerDeck');
    const upperDeck = document.getElementById('upperDeck');
    
    const lowerSeats = seats.filter(s => s.deck === 'lower');
    const upperSeats = seats.filter(s => s.deck === 'upper');
    
    lowerDeck.innerHTML = lowerSeats.map(seat => createSeatHTML(seat)).join('');
    upperDeck.innerHTML = upperSeats.map(seat => createSeatHTML(seat)).join('');
    
    // Add click listeners
    document.querySelectorAll('.seat:not(.booked)').forEach(seatEl => {
        seatEl.addEventListener('click', function() {
            toggleSeatSelection(this.dataset.seatNumber);
        });
    });
}

function createSeatHTML(seat) {
    const isSelected = bookingState.selectedSeats.includes(seat.seatNumber);
    let statusClass = seat.status;
    
    if (isSelected) statusClass = 'selected';
    
    const isSleeper = bookingState.busDetails.busType.includes('sleeper');
    const sleeperClass = isSleeper ? 'sleeper' : '';
    
    return `
        <div class="seat ${statusClass} ${sleeperClass}" 
             data-seat-number="${seat.seatNumber}" 
             data-price="${seat.price}"
             ${seat.status === 'booked' ? 'disabled' : ''}>
            ${seat.seatNumber}
        </div>
    `;
}

// ----------------------------------------
// Seat Selection
// ----------------------------------------
function toggleSeatSelection(seatNumber) {
    const seatEl = document.querySelector(`[data-seat-number="${seatNumber}"]`);
    if (!seatEl || seatEl.classList.contains('booked')) return;
    
    const index = bookingState.selectedSeats.indexOf(seatNumber);
    
    if (index > -1) {
        // Deselect
        bookingState.selectedSeats.splice(index, 1);
        seatEl.classList.remove('selected');
        
        // Restore original status
        const seatData = bookingState.busDetails.seats.find(s => s.seatNumber === seatNumber);
        if (seatData) {
            seatEl.classList.add(seatData.status);
        }
    } else {
        // Check max seats
        if (bookingState.selectedSeats.length >= 6) {
            showToast('Maximum 6 seats can be selected', 'warning');
            return;
        }
        
        // Select
        bookingState.selectedSeats.push(seatNumber);
        seatEl.classList.remove('available', 'ladies');
        seatEl.classList.add('selected');
        
        // Animate
        seatEl.classList.add('seat-select-animate');
        setTimeout(() => seatEl.classList.remove('seat-select-animate'), 300);
    }
    
    updateSeatSelection();
    updateBookingSummary();
}

function updateSeatSelection() {
    const selectedDisplay = document.getElementById('selectedSeatsDisplay');
    const seatTotalDisplay = document.getElementById('seatTotalDisplay');
    const proceedBtn = document.getElementById('proceedStep2');
    
    if (bookingState.selectedSeats.length === 0) {
        selectedDisplay.textContent = 'None';
        seatTotalDisplay.textContent = '0';
        proceedBtn.disabled = true;
    } else {
        selectedDisplay.textContent = bookingState.selectedSeats.join(', ');
        
        // Calculate total
        let total = 0;
        bookingState.selectedSeats.forEach(seatNum => {
            const seat = bookingState.busDetails.seats.find(s => s.seatNumber === seatNum);
            if (seat) total += seat.price;
        });
        
        bookingState.baseFare = total;
        seatTotalDisplay.textContent = total.toLocaleString();
        proceedBtn.disabled = false;
    }
}

// ----------------------------------------
// Booking Summary
// ----------------------------------------
function updateBookingSummary() {
    const baseFare = bookingState.baseFare;
    const taxes = Math.round(baseFare * 0.05); // 5% tax
    const discount = bookingState.discount;
    const total = baseFare + taxes - discount;
    
    bookingState.taxes = taxes;
    bookingState.totalAmount = total;
    
    document.getElementById('summarySeats').textContent = 
        bookingState.selectedSeats.length > 0 ? bookingState.selectedSeats.join(', ') : '-';
    document.getElementById('summaryPassengers').textContent = bookingState.selectedSeats.length;
    document.getElementById('summaryBaseFare').textContent = baseFare.toLocaleString();
    document.getElementById('summaryTaxes').textContent = taxes.toLocaleString();
    document.getElementById('summaryTotal').textContent = total.toLocaleString();
    
    // Update payment button
    document.getElementById('finalAmountBtn').textContent = total.toLocaleString();
}

// ----------------------------------------
// Step Navigation
// ----------------------------------------
function goToStep(step) {
    // Validate before moving
    if (step === 2 && bookingState.selectedSeats.length === 0) {
        showToast('Please select at least one seat', 'warning');
        return;
    }
    
    if (step === 3) {
        if (!validatePassengerDetails()) {
            return;
        }
        collectPassengerDetails();
    }
    
    // Hide all steps
    document.querySelectorAll('.booking-step').forEach(el => el.classList.add('d-none'));
    
    // Show target step
    document.getElementById(`step${step}`).classList.remove('d-none');
    
    // Update progress
    document.querySelectorAll('.progress-step').forEach((el, index) => {
        if (index + 1 < step) {
            el.classList.add('completed');
            el.classList.remove('active');
        } else if (index + 1 === step) {
            el.classList.add('active');
            el.classList.remove('completed');
        } else {
            el.classList.remove('active', 'completed');
        }
    });
    
    document.querySelectorAll('.progress-line').forEach((el, index) => {
        if (index + 1 < step) {
            el.classList.add('completed');
        } else {
            el.classList.remove('completed');
        }
    });
    
    // Generate passenger forms if going to step 2
    if (step === 2) {
        generatePassengerForms();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ----------------------------------------
// Passenger Forms
// ----------------------------------------
function generatePassengerForms() {
    const container = document.getElementById('passengerForms');
    
    container.innerHTML = bookingState.selectedSeats.map((seat, index) => `
        <div class="passenger-form mb-4 p-3 bg-light rounded">
            <h6 class="mb-3">
                <i class="fas fa-user text-primary me-2"></i>
                Passenger ${index + 1} - Seat ${seat}
            </h6>
            <div class="row g-3">
                <div class="col-md-4">
                    <label class="form-label">Full Name *</label>
                    <input type="text" class="form-control passenger-name" data-seat="${seat}" required>
                </div>
                <div class="col-md-4">
                    <label class="form-label">Age *</label>
                    <input type="number" class="form-control passenger-age" data-seat="${seat}" min="1" max="100" required>
                </div>
                <div class="col-md-4">
                    <label class="form-label">Gender *</label>
                    <select class="form-select passenger-gender" data-seat="${seat}" required>
                        <option value="">Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>
            </div>
        </div>
    `).join('');
}

function validatePassengerDetails() {
    let isValid = true;
    
    document.querySelectorAll('.passenger-name').forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });
    
    document.querySelectorAll('.passenger-age').forEach(input => {
        if (!input.value || input.value < 1 || input.value > 100) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });
    
    document.querySelectorAll('.passenger-gender').forEach(input => {
        if (!input.value) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });
    
    const email = document.getElementById('contactEmail');
    const phone = document.getElementById('contactPhone');
    
    if (!email.value || !email.value.includes('@')) {
        email.classList.add('is-invalid');
        isValid = false;
    } else {
        email.classList.remove('is-invalid');
    }
    
    if (!phone.value || phone.value.length < 10) {
        phone.classList.add('is-invalid');
        isValid = false;
    } else {
        phone.classList.remove('is-invalid');
    }
    
    if (!isValid) {
        showToast('Please fill all required fields correctly', 'warning');
    }
    
    return isValid;
}

function collectPassengerDetails() {
    bookingState.passengers = [];
    
    bookingState.selectedSeats.forEach(seat => {
        const name = document.querySelector(`.passenger-name[data-seat="${seat}"]`).value;
        const age = document.querySelector(`.passenger-age[data-seat="${seat}"]`).value;
        const gender = document.querySelector(`.passenger-gender[data-seat="${seat}"]`).value;
        
        bookingState.passengers.push({
            name,
            age: parseInt(age),
            gender,
            seat
        });
    });
    
    bookingState.contactEmail = document.getElementById('contactEmail').value;
    bookingState.contactPhone = document.getElementById('contactPhone').value;
}

// ----------------------------------------
// Payment Methods
// ----------------------------------------
function initializePaymentMethods() {
    document.querySelectorAll('input[name="paymentMethod"]').forEach(input => {
        input.addEventListener('change', function() {
            // Hide all details
            document.querySelectorAll('.payment-details').forEach(el => el.classList.add('d-none'));
            
            // Show selected details
            const detailsId = this.id.replace('pay', '').toLowerCase() + 'Details';
            const details = document.getElementById(detailsId);
            if (details) details.classList.remove('d-none');
            
            bookingState.paymentMethod = this.value;
        });
    });
}

// ----------------------------------------
// Coupon/Offers
// ----------------------------------------
async function loadAvailableCoupons() {
    const container = document.getElementById('availableCoupons');
    if (!container) return;
    
    try {
        const offers = await MockAPI.getAllOffers();
        const topOffers = offers.slice(0, 4);
        
        container.innerHTML = topOffers.map(offer => `
            <span class="coupon-chip" onclick="applyCouponCode('${offer.couponCode}')">
                ${offer.couponCode}
            </span>
        `).join('');
    } catch (error) {
        console.error('Error loading coupons:', error);
    }
}

function applyCouponCode(code) {
    document.getElementById('couponCode').value = code;
    applyCoupon();
}

async function applyCoupon() {
    const couponCode = document.getElementById('couponCode').value.trim();
    const couponMessage = document.getElementById('couponMessage');
    
    if (!couponCode) {
        showCouponMessage('Please enter a coupon code', 'danger');
        return;
    }
    
    if (bookingState.baseFare === 0) {
        showCouponMessage('Please select seats first', 'warning');
        return;
    }
    
    try {
        const result = await MockAPI.validateCoupon(couponCode, bookingState.baseFare);
        
        if (result.valid) {
            bookingState.discount = result.discount;
            bookingState.appliedCoupon = result.offer;
            
            // Update UI
            showCouponMessage(result.message, 'success');
            
            // Show discount in summary
            document.getElementById('discountRow').classList.remove('d-none');
            document.getElementById('appliedCouponCode').textContent = couponCode;
            document.getElementById('summaryDiscount').textContent = result.discount.toLocaleString();
            
            // Show applied offer banner
            document.getElementById('appliedOfferBanner').classList.remove('d-none');
            document.getElementById('appliedOfferText').textContent = 
                `${couponCode} applied! You saved ₹${result.discount}`;
            
            // Animate
            couponMessage.classList.add('coupon-applied');
            
            updateBookingSummary();
            
        } else {
            showCouponMessage(result.message, 'danger');
            bookingState.discount = 0;
            bookingState.appliedCoupon = null;
            document.getElementById('discountRow').classList.add('d-none');
            document.getElementById('appliedOfferBanner').classList.add('d-none');
            updateBookingSummary();
        }
    } catch (error) {
        console.error('Error validating coupon:', error);
        showCouponMessage('Error validating coupon', 'danger');
    }
}

function showCouponMessage(message, type) {
    const couponMessage = document.getElementById('couponMessage');
    couponMessage.classList.remove('d-none', 'text-success', 'text-danger', 'text-warning');
    couponMessage.classList.add(`text-${type}`);
    couponMessage.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-1"></i>
        ${message}
    `;
}

// ----------------------------------------
// Payment Processing
// ----------------------------------------
async function processPayment() {
    // Show processing modal
    const processingModal = new bootstrap.Modal(document.getElementById('processingModal'));
    processingModal.show();
    
    try {
        const bookingData = {
            userId: getCurrentUser()?._id || 'guest',
            userName: bookingState.passengers[0]?.name || 'Guest',
            routeId: bookingState.busDetails.route._id,
            busId: bookingState.busDetails._id,
            operatorId: bookingState.busDetails.operatorId,
            fromCity: bookingState.busDetails.route.fromCityDisplay,
            toCity: bookingState.busDetails.route.toCityDisplay,
            travelDate: bookingState.busDetails.travelDate,
            departureTime: bookingState.busDetails.route.departureTime,
            arrivalTime: bookingState.busDetails.route.arrivalTime,
            busName: bookingState.busDetails.operatorName,
            busType: bookingState.busDetails.busTypeDisplay,
            seats: bookingState.selectedSeats,
            passengers: bookingState.passengers,
            baseFare: bookingState.baseFare,
            taxes: bookingState.taxes,
            discount: bookingState.discount,
            couponCode: bookingState.appliedCoupon?.couponCode || null,
            totalAmount: bookingState.totalAmount,
            paymentMethod: bookingState.paymentMethod,
            contactEmail: bookingState.contactEmail,
            contactPhone: bookingState.contactPhone
        };
        
        const result = await MockAPI.createBooking(bookingData);
        
        processingModal.hide();
        
        if (result.success) {
            // Update ticket preview
            updateTicketPreview(result.booking);
            
            // Show success modal
            setTimeout(() => {
                const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                successModal.show();
            }, 300);
            
            // Save booking to localStorage
            saveBookingToLocal(result.booking);
        } else {
            showToast('Booking failed. Please try again.', 'danger');
        }
        
    } catch (error) {
        console.error('Payment error:', error);
        processingModal.hide();
        showToast('Payment failed. Please try again.', 'danger');
    }
}

function updateTicketPreview(booking) {
    document.getElementById('ticketFrom').textContent = booking.fromCity;
    document.getElementById('ticketTo').textContent = booking.toCity;
    document.getElementById('ticketDeparture').textContent = booking.departureTime;
    document.getElementById('ticketArrival').textContent = booking.arrivalTime;
    document.getElementById('ticketBus').textContent = booking.busName;
    document.getElementById('ticketDate').textContent = formatDisplayDate(booking.travelDate);
    document.getElementById('ticketSeats').textContent = booking.seats.join(', ');
    document.getElementById('ticketPNR').textContent = booking.pnr;
    document.getElementById('ticketAmount').textContent = `₹${booking.totalAmount.toLocaleString()}`;
}

function saveBookingToLocal(booking) {
    const bookings = JSON.parse(localStorage.getItem('busgo_bookings') || '[]');
    bookings.unshift(booking);
    localStorage.setItem('busgo_bookings', JSON.stringify(bookings));
}

// ----------------------------------------
// Utility
// ----------------------------------------
function getCurrentUser() {
    const user = localStorage.getItem('busgo_user');
    return user ? JSON.parse(user) : null;
}
