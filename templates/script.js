// State Management
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let jobs = JSON.parse(localStorage.getItem('jobs')) || [];
let users = JSON.parse(localStorage.getItem('users')) || [];

// DOM Elements
const app = document.getElementById('app');
const navHome = document.getElementById('nav-home');
const navDashboard = document.getElementById('nav-dashboard');
const navProfile = document.getElementById('nav-profile');
const navLogout = document.getElementById('nav-logout');
const logoBtn = document.getElementById('logo-btn');

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    updateNavbar();
    if (currentUser) {
        renderContribute();
    } else {
        renderLanding();
    }
});

// Theme Management
function toggleTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
    }
}

// Navigation Logic
function updateNavbar() {
    if (currentUser) {
        navDashboard.classList.remove('hidden');
        navProfile.classList.remove('hidden');
        navLogout.classList.remove('hidden');
        navHome.classList.add('hidden');
        navProfile.textContent = `My Profile`;
    } else {
        navDashboard.classList.add('hidden');
        navProfile.classList.add('hidden');
        navLogout.classList.add('hidden');
        navHome.classList.remove('hidden');
    }
}

navHome.addEventListener('click', renderLanding);
navDashboard.addEventListener('click', renderJobList);
navProfile.addEventListener('click', renderProfile);
logoBtn.addEventListener('click', () => {
    if (currentUser) renderContribute();
    else renderLanding();
});

navLogout.addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateNavbar();
    renderLanding();
});

// View Renderers
function renderLanding() {
    toggleTheme('dark');
    updateNavbar();
    app.innerHTML = `
        <!-- Services Section (What We Do?) -->
        <div class="services" style="padding-bottom: 20px;">
            <h2>What We Do?</h2>
            <div class="service-boxes">
                <div class="box">
                    <h3>Verified Postings</h3>
                    <p>Discover real job openings verified for authenticity and active status.</p>
                </div>
                <div class="box">
                    <h3>Community Driven</h3>
                    <p>Users contribute real-time job openings to help others find their dream careers.</p>
                </div>
                <div class="box">
                    <h3>No Duplicates</h3>
                    <p>Our platform ensures that the same job is never posted twice, keeping it clean.</p>
                </div>
                <div class="box">
                    <h3>Global Access</h3>
                    <p>All contributed jobs are visible to every user globally for maximum reach.</p>
                </div>
            </div>
        </div>

        <!-- Hero Section -->
        <div class="hero">
            <div class="hero-text">
                <h1>Job Connect</h1>
                <p>Contribute a job, get more opportunities.</p>
                <div class="hero-btns" style="display: flex; gap: 15px;">
                    <button class="btn" onclick="renderSignup()">Sign Up</button>
                    <button class="btn" style="background: transparent; border: 2px solid #00c3ff; color: #00c3ff;" onclick="renderLogin()">Login</button>
                </div>
            </div>
            <img src="https://images.unsplash.com/photo-1492724441997-5dc865305da7" alt="Job Search">
        </div>
    `;
}

function renderSignup() {
    toggleTheme('light');
    app.innerHTML = `
        <div class="auth-container">
            <div class="form-box">
                <h2>Create Account</h2>
                <div id="alert-box"></div>
                <form id="signup-form">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="name" required>
                    </div>
                    <div class="form-group">
                        <label>Username</label>
                        <input type="text" id="username" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="email" required>
                    </div>
                    <div class="form-group">
                        <label>Bio</label>
                        <textarea id="bio" rows="2" placeholder="Tell us about yourself"></textarea>
                    </div>
                    <div class="form-group">
                        <label>Location</label>
                        <input type="text" id="location" placeholder="e.g. New York, USA">
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="password" required>
                    </div>
                    <div class="form-group">
                        <label>Confirm Password</label>
                        <input type="password" id="confirm-password" required>
                    </div>
                    <button type="submit" class="btn form-btn">Sign Up</button>
                </form>
                <div class="form-footer">
                    Already have an account? <span onclick="renderLogin()">Login</span>
                </div>
            </div>
        </div>
    `;

    document.getElementById('signup-form').addEventListener('submit', handleSignup);
}

function renderLogin() {
    toggleTheme('light');
    app.innerHTML = `
        <div class="auth-container">
            <div class="form-box">
                <h2>Login</h2>
                <div id="alert-box"></div>
                <form id="login-form">
                    <div class="form-group">
                        <label>Username</label>
                        <input type="text" id="login-username" required>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="login-password" required>
                    </div>
                    <button type="submit" class="btn form-btn">Login</button>
                </form>
                <div class="form-footer">
                    Don't have an account? <span onclick="renderSignup()">Sign Up</span>
                </div>
            </div>
        </div>
    `;

    document.getElementById('login-form').addEventListener('submit', handleLogin);
}

function renderContribute() {
    toggleTheme('light');
    app.innerHTML = `
        <div class="contribution-container">
            <h2>Contribute a Job</h2>
            <div id="alert-box"></div>
            <form id="contribute-form">
                <div class="form-group">
                    <label>Job Title</label>
                    <input type="text" id="job-title" placeholder="e.g. Software Engineer" required>
                </div>
                <div class="form-group">
                    <label>Company Name</label>
                    <input type="text" id="company" placeholder="e.g. Google" required>
                </div>
                <div class="form-group">
                    <label>Source</label>
                    <input type="text" id="source" placeholder="e.g. Company Website, Job Board" required>
                </div>
                <div class="form-group">
                    <label>Job Link (HTTPS only)</label>
                    <input type="url" id="job-link" placeholder="https://..." required>
                </div>
                <div class="form-group">
                    <label>Company Location</label>
                    <input type="text" id="job-location" placeholder="e.g. Remote / New York" required>
                </div>
                <div class="form-group">
                    <label>Employment Type</label>
                    <select id="job-type" required>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                        <option value="Internship">Internship</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Short Description</label>
                    <textarea id="job-desc" rows="3" placeholder="Briefly describe the role" required></textarea>
                </div>
                <button type="submit" class="btn form-btn">Post Job</button>
            </form>
        </div>
    `;

    document.getElementById('contribute-form').addEventListener('submit', handleContribute);
}

function renderJobList() {
    toggleTheme('light');
    app.innerHTML = `
        <div class="jobs-container">
            <h2>Available Job Postings</h2>
            <div id="job-grid" class="job-grid">
                <!-- Job cards will be injected here -->
            </div>
        </div>
    `;

    const jobGrid = document.getElementById('job-grid');
    if (jobs.length === 0) {
        jobGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #ccc;">No jobs posted yet. Be the first to contribute!</p>';
        return;
    }

    jobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <span class="source-tag">${job.source}</span>
            <h3>${job.title}</h3>
            <p class="company">${job.company}</p>
            <div class="details">
                <p><strong>📍 Location:</strong> ${job.location}</p>
                <p><strong>💼 Type:</strong> ${job.type}</p>
                <p><strong>📝 Desc:</strong> ${job.desc}</p>
                <p style="font-size: 0.8rem; margin-top: 10px; color: #888;">Posted by: ${job.postedBy}</p>
            </div>
            <button class="btn" style="margin-top: 15px;" onclick="window.open('${job.link}', '_blank')">Apply Now</button>
        `;
        jobGrid.appendChild(card);
    });
}

function renderProfile() {
    toggleTheme('light');
    const userJobs = jobs.filter(j => j.postedBy === currentUser.username);
    
    app.innerHTML = `
        <div class="profile-container">
            <div class="profile-header">
                <div class="profile-icon">${currentUser.name.charAt(0).toUpperCase()}</div>
                <div class="profile-info" style="text-align: left; display: flex; flex-direction: column; justify-content: center;">
                    <h2 style="margin: 0;">${currentUser.name}</h2>
                    <div class="edit-btn" style="width: fit-content; margin-top: 10px;" onclick="renderEditProfile()">Edit Profile</div>
                </div>
            </div>

            <div class="history-section">
                <h3>Your Contribution History</h3>
                <div class="job-grid">
                    ${userJobs.length > 0 ? '' : '<p style="color: #ccc; text-align: center; width: 100%;">You haven\'t posted any jobs yet.</p>'}
                </div>
            </div>
        </div>
    `;

    const historyGrid = app.querySelector('.job-grid');
    userJobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <span class="source-tag">${job.source}</span>
            <h3>${job.title}</h3>
            <p class="company">${job.company}</p>
            <div class="details">
                <p>📍 ${job.location}</p>
            </div>
            <button class="btn btn-secondary" style="margin-top: auto;" onclick="window.open('${job.link}', '_blank')">View Posting</button>
        `;
        historyGrid.appendChild(card);
    });
}

function renderEditProfile() {
    toggleTheme('light');
    app.innerHTML = `
        <div class="auth-container">
            <div class="form-box" style="max-width: 600px;">
                <h2>Edit Profile Details</h2>
                <div id="alert-box"></div>
                <div style="background: #f5faff; padding: 20px; border-radius: 10px; margin-bottom: 20px; border: 1px solid #bbdefb;">
                    <p style="color: #1a237e; margin-bottom: 10px;"><strong>Username:</strong> @${currentUser.username}</p>
                    <p style="color: #1a237e; margin-bottom: 10px;"><strong>Current Email:</strong> ${currentUser.email}</p>
                    <p style="color: #555; font-size: 0.9rem;">${currentUser.bio || 'No bio provided'}</p>
                    <p style="color: #555; font-size: 0.9rem; margin-top: 5px;">📍 ${currentUser.location || 'Not specified'}</p>
                </div>
                <form id="edit-profile-form">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="edit-name" value="${currentUser.name}" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="edit-email" value="${currentUser.email}" required>
                    </div>
                    <div class="form-group">
                        <label>Bio</label>
                        <textarea id="edit-bio" rows="2">${currentUser.bio || ''}</textarea>
                    </div>
                    <div class="form-group">
                        <label>Your Location</label>
                        <input type="text" id="edit-location" value="${currentUser.location || ''}">
                    </div>
                    <div class="form-group">
                        <label>New Password (leave blank to keep current)</label>
                        <input type="password" id="edit-password">
                    </div>
                    <button type="submit" class="btn form-btn">Update Profile</button>
                    <button type="button" class="btn btn-secondary form-btn" style="margin-top: 10px;" onclick="renderProfile()">Cancel</button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('edit-profile-form').addEventListener('submit', handleUpdateProfile);
}

// Event Handlers
function handleSignup(e) {
    e.preventDefault();
    const alertBox = document.getElementById('alert-box');
    const name = document.getElementById('name').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const bio = document.getElementById('bio').value;
    const location = document.getElementById('location').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
        showAlert(alertBox, 'Passwords do not match!', 'error');
        return;
    }

    if (users.find(u => u.username === username)) {
        showAlert(alertBox, 'Username already exists!', 'error');
        return;
    }

    const newUser = { name, username, email, bio, location, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showAlert(alertBox, 'Signup successful! Redirecting to login...', 'success');
    setTimeout(renderLogin, 1500);
}

function handleLogin(e) {
    e.preventDefault();
    const alertBox = document.getElementById('alert-box');
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateNavbar();
        renderJobList();
    } else {
        showAlert(alertBox, 'Invalid username or password!', 'error');
    }
}

// ✅ Function to check if link is reachable and contains job-related info
async function verifyJobLink(url) {
    try {
        // If it's a LinkedIn collection URL, try to extract the jobId and check the direct view link instead
        let verifyUrl = url;
        if (url.includes('linkedin.com/jobs/collections')) {
            const match = url.match(/currentJobId=(\d+)/);
            if (match) verifyUrl = `https://www.linkedin.com/jobs/view/${match[1]}`;
        }

        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(verifyUrl)}`;
        const response = await fetch(proxyUrl);
        if (!response.ok) return false;
        const data = await response.json();
        
        // Check for 404 or other errors from the target site
        if (data.status && data.status.http_code >= 400) return false;

        const content = data.contents;
        if (!content || content.length < 200) return false; 

        const notFoundIndicators = ["job not found", "job has expired", "this job is no longer available", "page not found", "job posting is no longer active"];
        const lowercaseContent = content.toLowerCase();

        // If LinkedIn shows a login wall, check for LinkedIn identifiers
        const isLinkedInLogin = url.includes('linkedin.com') && (lowercaseContent.includes('sign in') || lowercaseContent.includes('log in'));
        if (isLinkedInLogin) {
            return lowercaseContent.includes('linkedin') || lowercaseContent.includes('jobs');
        }

        return !notFoundIndicators.some(indicator => lowercaseContent.includes(indicator));
    } catch (error) {
        console.error("Verification error:", error);
        return false; // Reject if verification fails
    }
}

async function handleContribute(e) {
    e.preventDefault();
    const alertBox = document.getElementById('alert-box');
    const title = document.getElementById('job-title').value;
    const company = document.getElementById('company').value;
    const source = document.getElementById('source').value;
    const link = document.getElementById('job-link').value;
    const location = document.getElementById('job-location').value;
    const type = document.getElementById('job-type').value;
    const desc = document.getElementById('job-desc').value;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;

    // Validation: HTTPS only
    if (!link.startsWith('https://')) {
        showAlert(alertBox, 'Job link must use HTTPS!', 'error');
        return;
    }

    // Validation: Duplicate link
    if (jobs.find(j => j.link === link)) {
        showAlert(alertBox, 'This job has already been posted!', 'error');
        return;
    }

    // ✅ Real-time verification
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span> Verifying...';
    showAlert(alertBox, 'Verifying job link authenticity...', 'info', 0);

    const isLinkValid = await verifyJobLink(link);

    if (!isLinkValid) {
        showAlert(alertBox, 'Error: Could not verify job existence. The link may be broken or the job might have expired.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
        return;
    }

    const newJob = { 
        title, company, source, link, location, type, desc, 
        postedBy: currentUser.username,
        id: Date.now() 
    };

    jobs.push(newJob);
    localStorage.setItem('jobs', JSON.stringify(jobs));
    
    showAlert(alertBox, 'Job posted successfully!', 'success');
    setTimeout(renderJobList, 1000);
}

function handleUpdateProfile(e) {
    e.preventDefault();
    const alertBox = document.getElementById('alert-box');
    const name = document.getElementById('edit-name').value;
    const email = document.getElementById('edit-email').value;
    const bio = document.getElementById('edit-bio').value;
    const location = document.getElementById('edit-location').value;
    const password = document.getElementById('edit-password').value;

    // Update in users array
    const userIndex = users.findIndex(u => u.username === currentUser.username);
    users[userIndex].name = name;
    users[userIndex].email = email;
    users[userIndex].bio = bio;
    users[userIndex].location = location;
    if (password) users[userIndex].password = password;

    // Update currentUser and localStorage
    currentUser = users[userIndex];
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showAlert(alertBox, 'Profile updated successfully!', 'success');
    updateNavbar();
    setTimeout(renderProfile, 1000);
}

// Helpers
function showAlert(box, message, type, duration = 3000) {
    box.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    if (duration > 0) {
        setTimeout(() => { box.innerHTML = ''; }, duration);
    }
}
