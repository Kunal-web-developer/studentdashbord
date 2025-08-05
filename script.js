// Backend data in JSON format (simulated)
const backendData = {
    "currentUser": {
        "id": 1,
        "name": "Alex Johnson",
        "email": "alex.johnson@example.com",
        "referralCode": "alex2025",
        "donationsRaised": 1250,
        "rewards": [
            {
                "id": 1,
                "name": "Bronze Badge",
                "description": "Earned for raising $500",
                "unlocked": true,
                "image": "https://via.placeholder.com/150?text=Bronze"
            },
            {
                "id": 2,
                "name": "Silver Badge",
                "description": "Earned for raising $1000",
                "unlocked": true,
                "image": "https://via.placeholder.com/150?text=Silver"
            },
            {
                "id": 3,
                "name": "Gold Badge",
                "description": "Earned for raising $1500",
                "unlocked": false,
                "image": "https://via.placeholder.com/150?text=Gold"
            },
            {
                "id": 4,
                "name": "Exclusive Swag",
                "description": "Unlock at $2000",
                "unlocked": false,
                "image": "https://via.placeholder.com/150?text=Swag"
            }
        ]
    },
    "leaderboard": [
        {
            "id": 3,
            "name": "Sam Wilson",
            "referralCode": "sam2025",
            "donationsRaised": 2100,
            "rank": 1
        },
        {
            "id": 2,
            "name": "Taylor Smith",
            "referralCode": "taylor2025",
            "donationsRaised": 1800,
            "rank": 2
        },
        {
            "id": 1,
            "name": "Alex Johnson",
            "referralCode": "alex2025",
            "donationsRaised": 1250,
            "rank": 3
        },
        {
            "id": 4,
            "name": "Jordan Lee",
            "referralCode": "jordan2025",
            "donationsRaised": 950,
            "rank": 4
        },
        {
            "id": 5,
            "name": "Casey Kim",
            "referralCode": "casey2025",
            "donationsRaised": 600,
            "rank": 5
        }
    ]
};

// Simulate fetching data from backend
function fetchUserData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(backendData.currentUser);
        }, 500);
    });
}

function fetchLeaderboardData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(backendData.leaderboard);
        }, 500);
    });
}

// Tab functionality for login/signup
function openTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.style.display = 'none';
    });
    
    const tabButtons = document.querySelectorAll('.tab');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });
    
    document.getElementById(tabName).style.display = 'block';
    event.currentTarget.classList.add('active');
}

// Login form submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // No actual auth, just redirect to dashboard
            window.location.href = 'dashboard.html';
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // No actual signup, just redirect to dashboard
            window.location.href = 'dashboard.html';
        });
    }
    
    // Load dashboard data if on dashboard page
    if (window.location.pathname.includes('dashboard.html')) {
        loadDashboardData();
    }
    
    // Load leaderboard data if on leaderboard page
    if (window.location.pathname.includes('leaderboard.html')) {
        loadLeaderboardData();
    }
});

// Dashboard functionality
async function loadDashboardData() {
    try {
        const userData = await fetchUserData();
        
        // Update profile info
        document.getElementById('internName').textContent = userData.name;
        document.getElementById('referralCode').textContent = userData.referralCode;
        
        // Update donations
        document.getElementById('donationsRaised').textContent = `$${userData.donationsRaised.toLocaleString()}`;
        
        // Render rewards
        const rewardsContainer = document.getElementById('rewardsContainer');
        rewardsContainer.innerHTML = '';
        
        userData.rewards.forEach(reward => {
            const rewardCard = document.createElement('div');
            rewardCard.className = 'reward-card';
            rewardCard.innerHTML = `
                <img src="${reward.image}" alt="${reward.name}">
                <h3>${reward.name}</h3>
                <p>${reward.description}</p>
                <p class="${reward.unlocked ? 'unlocked' : 'locked'}">
                    ${reward.unlocked ? '✓ Unlocked' : '🔒 Locked'}
                </p>
            `;
            rewardsContainer.appendChild(rewardCard);
        });
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

// Leaderboard functionality
async function loadLeaderboardData() {
    try {
        const leaderboardData = await fetchLeaderboardData();
        const tableBody = document.querySelector('#leaderboardTable tbody');
        tableBody.innerHTML = '';
        
        leaderboardData.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.rank}</td>
                <td>${user.name}</td>
                <td>${user.referralCode}</td>
                <td>$${user.donationsRaised.toLocaleString()}</td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading leaderboard data:', error);
    }
}