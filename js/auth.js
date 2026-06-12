/* ========================================
   BusGo - Authentication Module
   Handles Login, Register, Role Management
   ======================================== */

// ----------------------------------------
// Authentication State
// ----------------------------------------
let currentUser = null;

// Check for existing session on page load
function checkAuth() {
    const savedUser = localStorage.getItem('busgo_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
}

// ----------------------------------------
// Login Handler
// ----------------------------------------
async function handleLogin(email, password, role) {
    try {
        const response = await MockAPI.loginUser(email, password, role);
        
        if (response.success) {
            currentUser = response.user;
            localStorage.setItem('busgo_user', JSON.stringify(currentUser));
            localStorage.setItem('busgo_token', response.token);
            
            updateUIForLoggedInUser();
            
            // Close modal
            const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
            if (loginModal) loginModal.hide();
            
            // Redirect based on role
            redirectBasedOnRole(role);
            
            return { success: true };
        } else {
            return { success: false, message: response.message };
        }
    } catch (error) {
        console.error('Login error:', error);
        return { success: false, message: 'An error occurred. Please try again.' };
    }
}

// ----------------------------------------
// Register Handler
// ----------------------------------------
async function handleRegister(userData) {
    try {
        const response = await MockAPI.registerUser(userData);
        
        if (response.success) {
            // Auto-login after registration
            currentUser = response.user;
            localStorage.setItem('busgo_user', JSON.stringify(currentUser));
            
            updateUIForLoggedInUser();
            
            // Close modal
            const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
            if (registerModal) registerModal.hide();
            
            // Show success message
            showToast('Registration successful! Welcome to BusGo.', 'success');
            
            return { success: true };
        } else {
            return { success: false, message: response.message };
        }
    } catch (error) {
        console.error('Registration error:', error);
        return { success: false, message: 'An error occurred. Please try again.' };
    }
}

// ----------------------------------------
// Logout Handler
// ----------------------------------------
function logout() {
    currentUser = null;
    localStorage.removeItem('busgo_user');
    localStorage.removeItem('busgo_token');
    
    // Redirect to home
    window.location.href = 'index.html';
}

// ----------------------------------------
// UI Updates
// ----------------------------------------
function updateUIForLoggedInUser() {
    if (!currentUser) return;
    
    // Hide login/register buttons
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const userDropdown = document.getElementById('userDropdown');
    const userNameDisplay = document.getElementById('userNameDisplay');
    
    if (loginBtn) loginBtn.style.display = 'none';
    if (registerBtn) registerBtn.style.display = 'none';
    if (userDropdown) userDropdown.style.display = 'block';
    if (userNameDisplay) userNameDisplay.textContent = currentUser.name;
    
    // Update navigation based on role
    updateNavigationByRole(currentUser.role);
}

function updateNavigationByRole(role) {
    const userMenus = document.querySelectorAll('.user-menu');
    const operatorMenus = document.querySelectorAll('.operator-menu');
    const adminMenus = document.querySelectorAll('.admin-menu');
    
    // Hide all role-specific menus first
    userMenus.forEach(el => el.classList.remove('d-none'));
    operatorMenus.forEach(el => el.classList.add('d-none'));
    adminMenus.forEach(el => el.classList.add('d-none'));
    
    // Show menus based on role
    switch (role) {
        case 'operator':
            operatorMenus.forEach(el => el.classList.remove('d-none'));
            break;
        case 'admin':
            adminMenus.forEach(el => el.classList.remove('d-none'));
            operatorMenus.forEach(el => el.classList.remove('d-none'));
            break;
    }
}

function redirectBasedOnRole(role) {
    switch (role) {
        case 'operator':
            window.location.href = 'operator-dashboard.html';
            break;
        case 'admin':
            window.location.href = 'admin-dashboard.html';
            break;
        default:
            // Stay on current page or redirect to home for users
            break;
    }
}

// ----------------------------------------
// Role Check Functions
// ----------------------------------------
function isLoggedIn() {
    return currentUser !== null;
}

function getCurrentUser() {
    return currentUser;
}

function getUserRole() {
    return currentUser ? currentUser.role : null;
}

function isUser() {
    return currentUser && currentUser.role === 'user';
}

function isOperator() {
    return currentUser && currentUser.role === 'operator';
}

function isAdmin() {
    return currentUser && currentUser.role === 'admin';
}

// ----------------------------------------
// Protected Route Check
// ----------------------------------------
function requireAuth(allowedRoles = ['user', 'operator', 'admin']) {
    if (!isLoggedIn()) {
        showToast('Please login to continue', 'warning');
        const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
        loginModal.show();
        return false;
    }
    
    if (!allowedRoles.includes(currentUser.role)) {
        showToast('You do not have permission to access this page', 'danger');
        window.location.href = 'index.html';
        return false;
    }
    
    return true;
}

// ----------------------------------------
// Toast Notification
// ----------------------------------------
function showToast(message, type = 'info') {
    // Create toast container if not exists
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
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    toastContainer.insertAdjacentHTML('beforeend', toastHTML);
    
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement, { autohide: true, delay: 3000 });
    toast.show();
    
    // Remove from DOM after hidden
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}

// ----------------------------------------
// Form Handlers (Attach to DOM)
// ----------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication status
    checkAuth();
    
    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const role = document.getElementById('loginRole').value;
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Logging in...';
            submitBtn.disabled = true;
            
            const result = await handleLogin(email, password, role);
            
            if (!result.success) {
                showToast(result.message, 'danger');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }
    
    // Register Form Handler
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const userData = {
                name: document.getElementById('registerName').value,
                email: document.getElementById('registerEmail').value,
                phone: document.getElementById('registerPhone').value,
                password: document.getElementById('registerPassword').value,
                role: document.getElementById('registerRole').value
            };
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Registering...';
            submitBtn.disabled = true;
            
            const result = await handleRegister(userData);
            
            if (!result.success) {
                showToast(result.message, 'danger');
            }
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
    }
});

// Demo Login Helper (for testing)
function demoLogin(role) {
    const credentials = {
        'user': { email: 'john@email.com', password: 'password123' },
        'operator': { email: 'vrl@email.com', password: 'operator123' },
        'admin': { email: 'admin@busgo.com', password: 'admin123' }
    };
    
    const cred = credentials[role];
    if (cred) {
        document.getElementById('loginEmail').value = cred.email;
        document.getElementById('loginPassword').value = cred.password;
        document.getElementById('loginRole').value = role;
    }
}
