/* ========================================
   BusGo - Offers Module
   Coupon Validation & Discount Management
   ======================================== */

// ----------------------------------------
// Offers State
// ----------------------------------------
let allOffers = [];
let appliedOffer = null;

// ----------------------------------------
// Initialize
// ----------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    loadOffers();
});

// ----------------------------------------
// Load All Offers
// ----------------------------------------
async function loadOffers() {
    try {
        allOffers = await MockAPI.getAllOffers();
        return allOffers;
    } catch (error) {
        console.error('Error loading offers:', error);
        return [];
    }
}

// ----------------------------------------
// Get Offers by Category
// ----------------------------------------
function getOffersByCategory(category) {
    if (category === 'all') return allOffers;
    
    return allOffers.filter(offer => offer.offerType === category);
}

// ----------------------------------------
// Get Best Available Offer
// ----------------------------------------
function getBestOffer(bookingAmount, busType = null, operatorId = null, paymentMethod = null) {
    let applicableOffers = allOffers.filter(offer => {
        // Check minimum booking amount
        if (bookingAmount < offer.minBookingAmount) return false;
        
        // Check if active
        if (offer.status !== 'active') return false;
        
        // Check validity
        const today = new Date();
        const validTill = new Date(offer.validTill);
        if (today > validTill) return false;
        
        // Check usage limit
        if (offer.usedCount >= offer.usageLimit) return false;
        
        return true;
    });
    
    // Filter by specific criteria
    if (busType) {
        applicableOffers = applicableOffers.filter(offer => {
            if (offer.applicableTo === 'all') return true;
            if (offer.applicableTo === 'busType' && offer.busTypes?.includes(busType)) return true;
            return false;
        });
    }
    
    if (operatorId) {
        applicableOffers = applicableOffers.filter(offer => {
            if (offer.applicableTo === 'all') return true;
            if (offer.applicableTo === 'operator' && offer.operatorId === operatorId) return true;
            return false;
        });
    }
    
    if (paymentMethod) {
        applicableOffers = applicableOffers.filter(offer => {
            if (offer.applicableTo === 'all') return true;
            if (offer.applicableTo === 'paymentMethod' && offer.paymentMethods?.includes(paymentMethod)) return true;
            return false;
        });
    }
    
    // Sort by discount value (highest first)
    applicableOffers.sort((a, b) => {
        const discountA = calculateDiscount(a, bookingAmount);
        const discountB = calculateDiscount(b, bookingAmount);
        return discountB - discountA;
    });
    
    return applicableOffers[0] || null;
}

// ----------------------------------------
// Calculate Discount Amount
// ----------------------------------------
function calculateDiscount(offer, bookingAmount) {
    if (!offer) return 0;
    
    let discount = 0;
    
    if (offer.discountType === 'percentage') {
        discount = (bookingAmount * offer.discountValue) / 100;
    } else {
        discount = offer.discountValue;
    }
    
    // Apply max discount cap
    if (offer.maxDiscount && discount > offer.maxDiscount) {
        discount = offer.maxDiscount;
    }
    
    return Math.round(discount);
}

// ----------------------------------------
// Validate Coupon
// ----------------------------------------
async function validateCoupon(couponCode, bookingAmount, options = {}) {
    const { userId, busType, operatorId, paymentMethod, isFirstBooking } = options;
    
    const offer = allOffers.find(
        o => o.couponCode.toUpperCase() === couponCode.toUpperCase()
    );
    
    if (!offer) {
        return {
            valid: false,
            error: 'INVALID_CODE',
            message: 'Invalid coupon code. Please check and try again.'
        };
    }
    
    // Check if active
    if (offer.status !== 'active') {
        return {
            valid: false,
            error: 'INACTIVE',
            message: 'This coupon is no longer active.'
        };
    }
    
    // Check validity period
    const today = new Date();
    const validFrom = new Date(offer.validFrom);
    const validTill = new Date(offer.validTill);
    
    if (today < validFrom) {
        return {
            valid: false,
            error: 'NOT_STARTED',
            message: `This offer starts from ${formatDate(offer.validFrom)}`
        };
    }
    
    if (today > validTill) {
        return {
            valid: false,
            error: 'EXPIRED',
            message: 'This coupon has expired.'
        };
    }
    
    // Check usage limit
    if (offer.usedCount >= offer.usageLimit) {
        return {
            valid: false,
            error: 'LIMIT_REACHED',
            message: 'This coupon has reached its usage limit.'
        };
    }
    
    // Check minimum booking amount
    if (bookingAmount < offer.minBookingAmount) {
        return {
            valid: false,
            error: 'MIN_AMOUNT',
            message: `Minimum booking amount is ₹${offer.minBookingAmount}`
        };
    }
    
    // Check first-time user offer
    if (offer.offerType === 'first-time' && !isFirstBooking) {
        return {
            valid: false,
            error: 'NOT_ELIGIBLE',
            message: 'This offer is valid for first-time users only.'
        };
    }
    
    // Check bus type restriction
    if (offer.applicableTo === 'busType' && busType) {
        if (!offer.busTypes?.includes(busType)) {
            return {
                valid: false,
                error: 'BUS_TYPE_MISMATCH',
                message: `This offer is not valid for ${busType} buses.`
            };
        }
    }
    
    // Check operator restriction
    if (offer.applicableTo === 'operator' && operatorId) {
        if (offer.operatorId !== operatorId) {
            return {
                valid: false,
                error: 'OPERATOR_MISMATCH',
                message: 'This offer is not valid for this bus operator.'
            };
        }
    }
    
    // Check payment method restriction
    if (offer.applicableTo === 'paymentMethod' && paymentMethod) {
        if (!offer.paymentMethods?.includes(paymentMethod)) {
            return {
                valid: false,
                error: 'PAYMENT_MISMATCH',
                message: `This offer is valid only for ${offer.paymentMethods.join(', ')} payments.`
            };
        }
    }
    
    // Calculate discount
    const discount = calculateDiscount(offer, bookingAmount);
    
    return {
        valid: true,
        offer: offer,
        discount: discount,
        message: `🎉 ${offer.couponCode} applied! You save ₹${discount}`
    };
}

// ----------------------------------------
// Apply Offer
// ----------------------------------------
function applyOffer(offer, bookingAmount) {
    if (!offer) return null;
    
    const discount = calculateDiscount(offer, bookingAmount);
    
    appliedOffer = {
        ...offer,
        appliedDiscount: discount
    };
    
    return appliedOffer;
}

// ----------------------------------------
// Remove Applied Offer
// ----------------------------------------
function removeAppliedOffer() {
    appliedOffer = null;
    return true;
}

// ----------------------------------------
// Get Applied Offer
// ----------------------------------------
function getAppliedOffer() {
    return appliedOffer;
}

// ----------------------------------------
// Format Offer Display
// ----------------------------------------
function formatOfferCard(offer) {
    const discountText = offer.discountType === 'percentage' 
        ? `${offer.discountValue}% OFF`
        : `₹${offer.discountValue} OFF`;
    
    const validityText = formatDate(offer.validTill);
    
    return {
        code: offer.couponCode,
        title: offer.title,
        description: offer.description,
        discountText: discountText,
        validity: validityText,
        terms: offer.terms,
        badge: getOfferBadge(offer)
    };
}

function getOfferBadge(offer) {
    const today = new Date();
    const validTill = new Date(offer.validTill);
    const daysLeft = Math.ceil((validTill - today) / (1000 * 60 * 60 * 24));
    
    if (daysLeft <= 3) {
        return { text: 'LIMITED', class: 'limited' };
    }
    
    if (offer.usedCount < 100) {
        return { text: 'NEW', class: 'new' };
    }
    
    if (offer.discountValue >= 100 || (offer.discountType === 'percentage' && offer.discountValue >= 20)) {
        return { text: 'HOT', class: 'hot' };
    }
    
    return null;
}

// ----------------------------------------
// Utility Functions
// ----------------------------------------
function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

function isOfferValid(offer) {
    if (!offer || offer.status !== 'active') return false;
    
    const today = new Date();
    const validTill = new Date(offer.validTill);
    
    return today <= validTill && offer.usedCount < offer.usageLimit;
}

function getOffersByType(type) {
    return allOffers.filter(offer => offer.offerType === type && isOfferValid(offer));
}

function getOperatorOffers(operatorId) {
    return allOffers.filter(offer => 
        offer.applicableTo === 'operator' && 
        offer.operatorId === operatorId && 
        isOfferValid(offer)
    );
}

function getPaymentOffers(paymentMethod) {
    return allOffers.filter(offer => 
        offer.applicableTo === 'paymentMethod' && 
        offer.paymentMethods?.includes(paymentMethod) && 
        isOfferValid(offer)
    );
}

// ----------------------------------------
// Export Functions
// ----------------------------------------
window.OffersModule = {
    loadOffers,
    getOffersByCategory,
    getBestOffer,
    calculateDiscount,
    validateCoupon,
    applyOffer,
    removeAppliedOffer,
    getAppliedOffer,
    formatOfferCard,
    getOffersByType,
    getOperatorOffers,
    getPaymentOffers
};
