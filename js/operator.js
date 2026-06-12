/* ========================================
   BusGo - Operator Dashboard Module
   Bus Operator Management Functions
   ======================================== */

// ----------------------------------------
// Initialize
// ----------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    checkOperatorAuth();
    initializeSidebar();
    initializeCharts();
    initializeDayButtons();
    loadOperatorData();
});

// ----------------------------------------
// Auth Check
// ----------------------------------------
function checkOperatorAuth() {
    const user = JSON.parse(localStorage.getItem('busgo_user') || 'null');
    
    if (!user || user.role !== 'operator') {
        // For demo purposes, allow access
        // In production, redirect to login
        console.log('Demo mode: Operator access granted');
    }
    
    // Update UI with operator name
    const operatorName = user?.name || 'VRL Travels';
    document.getElementById('operatorName').textContent = operatorName;
    document.getElementById('navOperatorName').textContent = operatorName;
}

// ----------------------------------------
// Sidebar Toggle
// ----------------------------------------
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('show');
}

function initializeSidebar() {
    // Close sidebar on outside click (mobile)
    document.addEventListener('click', function(e) {
        const sidebar = document.getElementById('sidebar');
        const toggleBtn = document.querySelector('[onclick="toggleSidebar()"]');
        
        if (window.innerWidth < 992 && 
            sidebar.classList.contains('show') && 
            !sidebar.contains(e.target) && 
            !toggleBtn.contains(e.target)) {
            sidebar.classList.remove('show');
        }
    });
}

// ----------------------------------------
// Section Navigation
// ----------------------------------------
function showSection(sectionId) {
    // Update page title
    const pageTitle = document.getElementById('pageTitle');
    const titles = {
        'dashboard': 'Dashboard',
        'buses': 'My Buses',
        'routes': 'Routes & Schedules',
        'bookings': 'Bookings',
        'offers': 'My Offers',
        'earnings': 'Earnings'
    };
    pageTitle.textContent = titles[sectionId] || 'Dashboard';
    
    // Hide all sections
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId + 'Section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update nav active state
    document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
        }
    });
    
    // Close sidebar on mobile
    if (window.innerWidth < 992) {
        document.getElementById('sidebar').classList.remove('show');
    }
}

// ----------------------------------------
// Charts (Placeholder Implementation)
// ----------------------------------------
function initializeCharts() {
    // In production, use Chart.js or similar library
    // This is a CSS-based placeholder implementation
    
    animateChartBars();
}

function animateChartBars() {
    const bars = document.querySelectorAll('.chart-bar');
    bars.forEach((bar, index) => {
        const height = bar.style.height;
        bar.style.height = '0';
        setTimeout(() => {
            bar.style.transition = 'height 0.5s ease';
            bar.style.height = height;
        }, index * 100);
    });
}

// ----------------------------------------
// Day Selection Buttons
// ----------------------------------------
function initializeDayButtons() {
    document.querySelectorAll('.day-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
            this.classList.toggle('btn-primary');
            this.classList.toggle('btn-outline-secondary');
        });
    });
}

// ----------------------------------------
// Load Operator Data
// ----------------------------------------
function loadOperatorData() {
    // In production, fetch from API
    // For now, using mock data
    
    loadDashboardStats();
    loadRecentBookings();
    loadBuses();
    loadRoutes();
    loadOperatorOffers();
    loadEarnings();
}

function loadDashboardStats() {
    // Stats are already hardcoded in HTML for demo
    // In production, fetch from API
}

function loadRecentBookings() {
    // Using mock data from HTML
    // In production, fetch from API
}

function loadBuses() {
    // Using mock data from HTML
    // In production, fetch from API
}

function loadRoutes() {
    // Using mock data from HTML
    // In production, fetch from API
}

function loadOperatorOffers() {
    // Using mock data from HTML
    // In production, fetch from API
}

function loadEarnings() {
    // Using mock data from HTML
    // In production, fetch from API
}

// ----------------------------------------
// Add Bus Handler
// ----------------------------------------
function addNewBus(formData) {
    // Simulate API call
    console.log('Adding new bus:', formData);
    
    showToast('Bus added successfully!', 'success');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addBusModal'));
    modal.hide();
    
    // Refresh bus list
    loadBuses();
}

// ----------------------------------------
// Add Route Handler
// ----------------------------------------
function addNewRoute(formData) {
    // Simulate API call
    console.log('Adding new route:', formData);
    
    showToast('Route added successfully!', 'success');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addRouteModal'));
    modal.hide();
    
    // Refresh route list
    loadRoutes();
}

// ----------------------------------------
// Add Offer Handler
// ----------------------------------------
function addNewOffer(formData) {
    // Simulate API call
    console.log('Adding new offer:', formData);
    
    showToast('Offer created successfully!', 'success');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addOfferModal'));
    modal.hide();
    
    // Refresh offers
    loadOperatorOffers();
}

// ----------------------------------------
// Delete Bus
// ----------------------------------------
function deleteBus(busId) {
    if (confirm('Are you sure you want to delete this bus?')) {
        // Simulate API call
        console.log('Deleting bus:', busId);
        
        showToast('Bus deleted successfully!', 'success');
        loadBuses();
    }
}

// ----------------------------------------
// Delete Route
// ----------------------------------------
function deleteRoute(routeId) {
    if (confirm('Are you sure you want to delete this route?')) {
        // Simulate API call
        console.log('Deleting route:', routeId);
        
        showToast('Route deleted successfully!', 'success');
        loadRoutes();
    }
}

// ----------------------------------------
// Toggle Offer Status
// ----------------------------------------
function toggleOfferStatus(offerId, isActive) {
    // Simulate API call
    console.log('Toggling offer status:', offerId, isActive);
    
    showToast(`Offer ${isActive ? 'activated' : 'deactivated'} successfully!`, 'success');
}

// ----------------------------------------
// Export Data
// ----------------------------------------
function exportBookings(format = 'csv') {
    // Simulate export
    showToast(`Exporting bookings as ${format.toUpperCase()}...`, 'info');
    
    setTimeout(() => {
        showToast('Export completed!', 'success');
    }, 1500);
}

function exportEarnings(format = 'csv') {
    // Simulate export
    showToast(`Exporting earnings report as ${format.toUpperCase()}...`, 'info');
    
    setTimeout(() => {
        showToast('Export completed!', 'success');
    }, 1500);
}

// ----------------------------------------
// Utility Functions
// ----------------------------------------
function formatCurrency(amount) {
    if (amount >= 10000000) {
        return '₹' + (amount / 10000000).toFixed(1) + 'Cr';
    } else if (amount >= 100000) {
        return '₹' + (amount / 100000).toFixed(1) + 'L';
    } else if (amount >= 1000) {
        return '₹' + (amount / 1000).toFixed(1) + 'K';
    }
    return '₹' + amount;
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

// ----------------------------------------
// Toast Notification
// ----------------------------------------
function showToast(message, type = 'info') {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        toastContainer.style.zIndex = '1100';
        document.body.appendChild(toastContainer);
    }
    
    const toastId = 'toast-' + Date.now();
    const bgClass = {
        'success': 'bg-success',
        'danger': 'bg-danger',
        'warning': 'bg-warning',
        'info': 'bg-info'
    }[type] || 'bg-info';
    
    const toastHTML = `
        <div id="${toastId}" class="toast align-items-center text-white ${bgClass} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    toastContainer.insertAdjacentHTML('beforeend', toastHTML);
    
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement, { autohide: true, delay: 3000 });
    toast.show();
    
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}

// ----------------------------------------
// Logout
// ----------------------------------------
function logout() {
    localStorage.removeItem('busgo_user');
    localStorage.removeItem('busgo_token');
    window.location.href = 'index.html';
}
