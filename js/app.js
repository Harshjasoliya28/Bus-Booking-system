/* ========================================
   BusGo - Main Application Script
   Home Page Functionality
   ======================================== */

// ----------------------------------------
// Initialize on DOM Load
// ----------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    initializeDatePicker();
    loadHomePageOffers();
    initializeSearchForm();
    initializeSmoothScroll();
});

// ----------------------------------------
// Date Picker Initialization
// ----------------------------------------
function initializeDatePicker() {
    const travelDateInput = document.getElementById('travelDate');
    if (travelDateInput && typeof flatpickr !== 'undefined') {
        flatpickr(travelDateInput, {
            minDate: 'today',
            maxDate: new Date().fp_incr(60), // 60 days from now
            dateFormat: 'd M Y',
            disableMobile: true,
            onChange: function(selectedDates, dateStr) {
                // Store ISO format for API
                if (selectedDates.length > 0) {
                    travelDateInput.dataset.isoDate = selectedDates[0].toISOString().split('T')[0];
                }
            }
        });
    }
}

// ----------------------------------------
// Load Home Page Offers
// ----------------------------------------
async function loadHomePageOffers() {
    const offersContainer = document.getElementById('offersContainer');
    if (!offersContainer) return;
    
    try {
        const offers = await MockAPI.getAllOffers();
        const featuredOffers = offers.slice(0, 4);
        
        offersContainer.innerHTML = featuredOffers.map((offer, index) => `
            <div class="col-md-6 col-lg-3">
                <div class="offer-card-mini animate-fade-in" style="animation-delay: ${index * 0.1}s;">
                    <div class="offer-mini-header ${getOfferBgClass(index)}">
                        <span class="discount-badge">
                            ${offer.discountType === 'percentage' ? offer.discountValue + '% OFF' : '₹' + offer.discountValue + ' OFF'}
                        </span>
                    </div>
                    <div class="offer-mini-body">
                        <h6>${offer.couponCode}</h6>
                        <p class="small text-muted mb-2">${offer.description}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-muted">
                                <i class="fas fa-calendar me-1"></i>
                                Till ${formatDate(offer.validTill)}
                            </small>
                            <button class="btn btn-outline-primary btn-sm" onclick="copyCouponCode('${offer.couponCode}')">
                                <i class="fas fa-copy"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading offers:', error);
    }
}

function getOfferBgClass(index) {
    const classes = ['bg-primary', 'bg-success', 'bg-danger', 'bg-warning'];
    return classes[index % classes.length];
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { day: 'numeric', month: 'short' };
    return date.toLocaleDateString('en-IN', options);
}

function copyCouponCode(code) {
    navigator.clipboard.writeText(code).then(() => {
        showToast('Coupon code copied: ' + code, 'success');
    });
}

// ----------------------------------------
// Search Form Handler
// ----------------------------------------
function initializeSearchForm() {
    const searchForm = document.getElementById('searchForm');
    if (!searchForm) return;
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fromCity = document.getElementById('fromCity').value;
        const toCity = document.getElementById('toCity').value;
        const travelDate = document.getElementById('travelDate').dataset.isoDate || 
                          new Date().toISOString().split('T')[0];
        const passengers = document.getElementById('passengers').value;
        
        // Validation
        if (!fromCity || !toCity) {
            showToast('Please select both cities', 'warning');
            return;
        }
        
        if (fromCity === toCity) {
            showToast('From and To cities cannot be the same', 'warning');
            return;
        }
        
        // Show loading
        showLoading(true);
        
        // Save search params and redirect
        const searchParams = new URLSearchParams({
            from: fromCity,
            to: toCity,
            date: travelDate,
            passengers: passengers
        });
        
        // Simulate loading delay
        setTimeout(() => {
            window.location.href = `search-results.html?${searchParams.toString()}`;
        }, 1500);
    });
}

// ----------------------------------------
// Loading Overlay
// ----------------------------------------
function showLoading(show) {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.classList.toggle('show', show);
        loadingOverlay.style.display = show ? 'flex' : 'none';
    }
}

// ----------------------------------------
// Smooth Scroll
// ----------------------------------------
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ----------------------------------------
// Navbar Scroll Effect
// ----------------------------------------
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow');
        } else {
            navbar.classList.remove('shadow');
        }
    }
});

// ----------------------------------------
// City Swap Functionality
// ----------------------------------------
function swapCities() {
    const fromCity = document.getElementById('fromCity') || document.getElementById('modifyFromCity');
    const toCity = document.getElementById('toCity') || document.getElementById('modifyToCity');
    
    if (fromCity && toCity) {
        const temp = fromCity.value;
        fromCity.value = toCity.value;
        toCity.value = temp;
    }
}

// ----------------------------------------
// Scroll Reveal Animation
// ----------------------------------------
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1
    });
    
    revealElements.forEach(el => observer.observe(el));
}

// ----------------------------------------
// Popular Routes Quick Search
// ----------------------------------------
function quickSearch(from, to) {
    document.getElementById('fromCity').value = from;
    document.getElementById('toCity').value = to;
    
    // Scroll to search form
    document.querySelector('.search-box').scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
    
    // Focus on date picker
    setTimeout(() => {
        document.getElementById('travelDate').focus();
    }, 500);
}
