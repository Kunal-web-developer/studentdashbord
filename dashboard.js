// Backend data in JSON format (simulated)
const backendData = {
    "users": [
        {
            "id": 1,
            "name": "Alex Johnson",
            "email": "alex@example.com",
            "referralCode": "alex2025",
            "donationsRaised": 1250,
            "rank": 3,
            "rewards": [
                {
                    "id": 1,
                    "name": "Bronze Badge",
                    "description": "Earned for raising $500",
                    "unlocked": true,
                    "image": "https://via.placeholder.com/300x200?text=Bronze+Badge"
                },
                {
                    "id": 2,
                    "name": "Silver Badge",
                    "description": "Earned for raising $1000",
                    "unlocked": true,
                    "image": "https://via.placeholder.com/300x200?text=Silver+Badge"
                },
                {
                    "id": 3,
                    "name": "Gold Badge",
                    "description": "Earned for raising $1500",
                    "unlocked": false,
                    "image": "https://via.placeholder.com/300x200?text=Gold+Badge"
                },
                {
                    "id": 4,
                    "name": "Platinum Badge",
                    "description": "Earned for raising $2000",
                    "unlocked": false,
                    "image": "https://via.placeholder.com/300x200?text=Platinum+Badge"
                }
            ]
        },
        {
            "id": 2,
            "name": "Taylor Smith",
            "email": "taylor@example.com",
            "referralCode": "taylor2025",
            "donationsRaised": 1800,
            "rank": 2,
            "rewards": [
                // Similar rewards structure
            ]
        }
    ]
};

// DOM Elements
const greetingName = document.getElementById('greetingName');
const userName = document.getElementById('userName');
const userAvatar = document.getElementById('userAvatar');
const referralCode = document.getElementById('referralCode');
const donationsRaised = document.getElementById('donationsRaised');
const currentRank = document.getElementById('currentRank');
const rewardsContainer = document.getElementById('rewardsContainer');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const logoutBtn = document.getElementById('logoutBtn');

// Get current user from localStorage
const currentUser = JSON.parse(localStorage.getItem('currentUser'));

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    }).format(amount);
}

// Display current date
function displayCurrentDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date();
    document.getElementById('currentDate').textContent = today.toLocaleDateString('en-US', options);
}

// Load dashboard data
function loadDashboardData() {
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    // Display user info
    greetingName.textContent = currentUser.name.split(' ')[0]; // First name only
    userName.textContent = currentUser.name;
    userAvatar.src = currentUser.avatar;

    // Find user in backend data
    const userData = backendData.users.find(user => user.id === currentUser.id) || backendData.users[0];

    // Display stats
    referralCode.textContent = userData.referralCode;
    donationsRaised.textContent = formatCurrency(userData.donationsRaised);
    currentRank.textContent = `#${userData.rank}`;

    // Display rewards
    rewardsContainer.innerHTML = '';
    userData.rewards.forEach(reward => {
        const rewardCard = document.createElement('div');
        rewardCard.className = 'reward-card';
        rewardCard.innerHTML = `
            <img src="${reward.image}" alt="${reward.name}">
            <div class="reward-info">
                <h3>${reward.name}</h3>
                <p>${reward.description}</p>
                <span class="reward-status ${reward.unlocked ? 'unlocked' : 'locked'}">
                    ${reward.unlocked ? '✓ Unlocked' : '🔒 Locked'}
                </span>
            </div>
        `;
        rewardsContainer.appendChild(rewardCard);
    });

    // Update progress
    const progressPercent = Math.min((userData.donationsRaised / 2500) * 100, 100);
    progressFill.style.width = `${progressPercent}%`;
    progressText.textContent = `${Math.round(progressPercent)}% of $2,500 goal`;
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Event Listeners
if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    displayCurrentDate();
    loadDashboardData();
});