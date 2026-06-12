/* ========================================
   BusGo - Admin Dashboard Module
   Admin Management Functions
   ======================================== */

// ----------------------------------------
// Initialize
// ----------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    initializeSidebar();
    initializeCharts();
    loadAdminData();
});

// ----------------------------------------
// Auth Check
// ----------------------------------------
function checkAdminAuth() {
    const user = JSON.parse(localStorage.getItem('busgo_user') || 'null');
    
    if (!user || user.role !== 'admin') {
        // For demo purposes, allow access
        // In production, redirect to login
        console.log('Demo mode: Admin access granted');
    }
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
        'dashboard': 'Admin Dashboard',
        'users': 'All Users',
        'operators': 'Bus Operators',
        'buses': 'All Buses',
        'bookings': 'All Bookings',
        'offers': 'Manage Offers',
        'revenue': 'Revenue Analytics'
    };
    pageTitle.textContent = titles[sectionId] || 'Admin Dashboard';
    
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
// Charts
// ----------------------------------------
function initializeCharts() {
    animateChartBars();
    animateStats();
}

function animateChartBars() {
    const bars = document.querySelectorAll('.chart-bar');
    bars.forEach((bar, index) => {
        const height = bar.style.height;
        bar.style.height = '0';
        setTimeout(() => {
            bar.style.transition = 'height 0.5s ease';
            bar.style.height = height;
        }, index * 50);
    });
}

function animateStats() {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// ----------------------------------------
// Load Admin Data
// ----------------------------------------
function loadAdminData() {
    loadDashboardStats();
    loadUsers();
    loadOperators();
    loadBuses();
    loadBookings();
    loadOffers();
    loadRevenue();
}

function loadDashboardStats() {
    // Stats are hardcoded in HTML for demo
    // In production, fetch from API
}

function loadUsers() {
    // Using mock data from HTML
    // In production, fetch from API
}

function loadOperators() {
    // Using mock data from HTML
    // In production, fetch from API
}

function loadBuses() {
    // Using mock data from HTML
    // In production, fetch from API
}

function loadBookings() {
    // Using mock data from HTML
    // In production, fetch from API
}

function loadOffers() {
    // Using mock data from HTML
    // In production, fetch from API
}

function loadRevenue() {
    // Using mock data from HTML
    // In production, fetch from API
}

// ----------------------------------------
// User Management
// ----------------------------------------
function viewUser(userId) {
    showToast('Opening user details...', 'info');
    // In production, open user detail modal/page
}

function blockUser(userId) {
    if (confirm('Are you sure you want to block this user?')) {
        showToast('User blocked successfully!', 'success');
        // In production, call API
    }
}

function unblockUser(userId) {
    showToast('User unblocked successfully!', 'success');
    // In production, call API
}

// ----------------------------------------
// Operator Management
// ----------------------------------------
function viewOperator(operatorId) {
    showToast('Opening operator details...', 'info');
    // In production, open operator detail modal/page
}

function approveOperator(operatorId) {
    if (confirm('Are you sure you want to approve this operator?')) {
        showToast('Operator approved successfully!', 'success');
        // In production, call API
        // Update UI
        location.reload();
    }
}

function rejectOperator(operatorId) {
    if (confirm('Are you sure you want to reject this operator?')) {
        showToast('Operator rejected!', 'warning');
        // In production, call API
        location.reload();
    }
}

function blockOperator(operatorId) {
    if (confirm('Are you sure you want to block this operator?')) {
        showToast('Operator blocked!', 'success');
        // In production, call API
    }
}

// ----------------------------------------
// Bus Management
// ----------------------------------------
function viewBus(busId) {
    showToast('Opening bus details...', 'info');
    // In production, open bus detail modal/page
}

function disableBus(busId) {
    if (confirm('Are you sure you want to disable this bus?')) {
        showToast('Bus disabled successfully!', 'success');
        // In production, call API
    }
}

// ----------------------------------------
// Offer Management
// ----------------------------------------
function createPlatformOffer(formData) {
    // Simulate API call
    console.log('Creating platform offer:', formData);
    
    showToast('Platform offer created successfully!', 'success');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addOfferModal'));
    modal.hide();
    
    // Refresh offers
    loadOffers();
}

function toggleOffer(offerId, isActive) {
    showToast(`Offer ${isActive ? 'enabled' : 'disabled'} successfully!`, 'success');
    // In production, call API
}

function editOffer(offerId) {
    showToast('Opening offer editor...', 'info');
    // In production, open edit modal
}

function deleteOffer(offerId) {
    if (confirm('Are you sure you want to delete this offer?')) {
        showToast('Offer deleted successfully!', 'success');
        // In production, call API
        loadOffers();
    }
}

function disableOperatorOffer(offerId) {
    if (confirm('Are you sure you want to disable this operator offer?')) {
        showToast('Operator offer disabled!', 'success');
        // In production, call API
    }
}

// ----------------------------------------
// Export Functions
// ----------------------------------------
function exportUsers(format = 'csv') {
    showToast(`Exporting users as ${format.toUpperCase()}...`, 'info');
    setTimeout(() => {
        showToast('Export completed!', 'success');
    }, 1500);
}

function exportBookings(format = 'csv') {
    showToast(`Exporting bookings as ${format.toUpperCase()}...`, 'info');
    setTimeout(() => {
        showToast('Export completed!', 'success');
    }, 1500);
}

function exportRevenue(format = 'csv') {
    showToast(`Exporting revenue report as ${format.toUpperCase()}...`, 'info');
    setTimeout(() => {
        showToast('Export completed!', 'success');
    }, 1500);
}

// ----------------------------------------
// Search & Filter
// ----------------------------------------
function searchUsers(query) {
    console.log('Searching users:', query);
    // In production, filter table or call API
}

function searchBookings(query) {
    console.log('Searching bookings:', query);
    // In production, filter table or call API
}

function filterOperatorsByStatus(status) {
    console.log('Filtering operators by status:', status);
    // In production, filter table
}

function filterBusesByOperator(operatorId) {
    console.log('Filtering buses by operator:', operatorId);
    // In production, filter table
}

function filterBusesByType(busType) {
    console.log('Filtering buses by type:', busType);
    // In production, filter table
}

// ----------------------------------------
// Revenue Analytics
// ----------------------------------------
function updateRevenueChart(period) {
    console.log('Updating revenue chart for period:', period);
    // In production, fetch data and update chart
    animateChartBars();
}

// ----------------------------------------
// Pagination
// ----------------------------------------
function goToPage(section, page) {
    console.log(`Going to page ${page} in ${section}`);
    // In production, fetch paginated data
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

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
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

// ----------------------------------------
// Keyboard Shortcuts
// ----------------------------------------
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('input[type="text"]')?.focus();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal.show');
        if (openModal) {
            const modal = bootstrap.Modal.getInstance(openModal);
            modal?.hide();
        }
    }
});
