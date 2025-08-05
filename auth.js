// Simulated user database with Indian names
const users = [
    {
        id: 1,
        name: "Rahul Sharma",
        email: "rahul@example.com",
        password: "password123",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        id: 2,
        name: "Priya Patel",
        email: "priya@example.com",
        password: "password123",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    }
];

// Store logged in user
let currentUser = null;

// DOM Elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Tab functionality
function openTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    const tabButtons = document.querySelectorAll('.tab');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });
    
    document.getElementById(tabName).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Login function
function login(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
        return true;
    }
    return false;
}

// Signup function
function signup(name, email, password) {
    const id = users.length + 1;
    const newUser = {
        id,
        name,
        email,
        password,
        avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${id}.jpg`
    };
    users.push(newUser);
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    window.location.href = 'dashboard.html';
}

// Demo login function
function demoLogin() {
    const demoUser = users[0]; // Use first user as demo
    currentUser = demoUser;
    localStorage.setItem('currentUser', JSON.stringify(demoUser));
    window.location.href = 'dashboard.html';
}

// Event Listeners
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (login(email, password)) {
            // Success - redirected in login function
        } else {
            alert('Invalid email or password. Try:\nEmail: rahul@example.com\nPassword: password123');
        }
    });

    // Add demo login button if it exists
    const demoLoginBtn = document.getElementById('demoLoginBtn');
    if (demoLoginBtn) {
        demoLoginBtn.addEventListener('click', demoLogin);
    }
}

if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        
        if (users.some(u => u.email === email)) {
            alert('Email already exists. Please login instead.');
        } else if (password.length < 6) {
            alert('Password must be at least 6 characters');
        } else {
            signup(name, email, password);
        }
    });
}