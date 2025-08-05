// Leaderboard data with Indian names
const leaderboardData = [
    {
        "id": 2,
        "name": "Priya Patel",
        "referralCode": "PRIYA2024",
        "donationsRaised": 120000,
        "rank": 1,
        "avatar": "https://randomuser.me/api/portraits/women/44.jpg",
        "company": "TechMahindra"
    },
    {
        "id": 1,
        "name": "Rahul Sharma",
        "referralCode": "RAHUL2024",
        "donationsRaised": 85000,
        "rank": 2,
        "avatar": "https://randomuser.me/api/portraits/men/32.jpg",
        "company": "Infosys"
    },
    {
        "id": 3,
        "name": "Arjun Singh",
        "referralCode": "ARJUN2024",
        "donationsRaised": 75000,
        "rank": 3,
        "avatar": "https://randomuser.me/api/portraits/men/22.jpg",
        "company": "TCS"
    },
    {
        "id": 4,
        "name": "Neha Gupta",
        "referralCode": "NEHA2024",
        "donationsRaised": 60000,
        "rank": 4,
        "avatar": "https://randomuser.me/api/portraits/women/63.jpg",
        "company": "Wipro"
    },
    {
        "id": 5,
        "name": "Vikram Joshi",
        "referralCode": "VIKRAM2024",
        "donationsRaised": 45000,
        "rank": 5,
        "avatar": "https://randomuser.me/api/portraits/men/28.jpg",
        "company": "HCL"
    }
];

// Format Indian currency
function formatINR(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Load leaderboard data
function loadLeaderboardData() {
    leaderboardTable.innerHTML = '';
    
    leaderboardData.forEach(user => {
        const row = leaderboardTable.insertRow();
        
        // Rank with medal emoji
        const rankCell = row.insertCell(0);
        let rankText = user.rank;
        if (user.rank === 1) rankText = '🥇 ' + rankText;
        else if (user.rank === 2) rankText = '🥈 ' + rankText;
        else if (user.rank === 3) rankText = '🥉 ' + rankText;
        rankCell.textContent = rankText;
        
        // Name with avatar and company
        const nameCell = row.insertCell(1);
        nameCell.innerHTML = `
            <div class="leaderboard-user">
                <img src="${user.avatar}" alt="${user.name}" class="leaderboard-avatar">
                <div>
                    <strong>${user.name}</strong>
                    <small>${user.company}</small>
                </div>
            </div>
        `;
        
        // Referral code
        const codeCell = row.insertCell(2);
        codeCell.textContent = user.referralCode;
        
        // Donations raised
        const donationsCell = row.insertCell(3);
        donationsCell.textContent = formatINR(user.donationsRaised);
        donationsCell.classList.add('donation-amount');
        
        // Highlight current user
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser && user.id === currentUser.id) {
            row.classList.add('current-user');
        }
    });
}

// Rest of the leaderboard.js remains the same...