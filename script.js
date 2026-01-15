// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            mobileNav.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (hamburger && !hamburger.contains(event.target) && mobileNav && !mobileNav.contains(event.target)) {
            mobileNav.classList.remove('active');
        }
    });
    
    // User dropdown toggle
    const userBtn = document.getElementById('userBtn');
    const userDropdown = document.getElementById('userDropdown');
    
    if (userBtn && userDropdown) {
        userBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            userDropdown.classList.remove('active');
        });
    }
    
    // Login/Signup tab switching
    const loginTabs = document.querySelectorAll('.login-tab');
    const loginForms = document.querySelectorAll('.login-form');
    
    if (loginTabs.length > 0) {
        loginTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const targetForm = this.getAttribute('data-form');
                
                // Update active tab
                loginTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Show target form
                loginForms.forEach(form => {
                    form.classList.remove('active');
                    if (form.id === targetForm) {
                        form.classList.add('active');
                    }
                });
            });
        });
    }
    
    // Switch to login tab when clicking "Login here" link
    const switchToLoginLinks = document.querySelectorAll('.switch-to-login');
    const loginTab = document.querySelector('.login-tab[data-form="loginForm"]');
    
    if (switchToLoginLinks.length > 0 && loginTab) {
        switchToLoginLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                loginTab.click();
            });
        });
    }
    
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Simple validation
            if (!email || !password) {
                showAlert('Please fill in all fields', 'error');
                return;
            }
            
            // Simulate login process
            showAlert('Login successful! Redirecting...', 'success');
            
            // In a real application, you would make an API call here
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        });
    }
    
    // Signup form submission
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            const userType = document.querySelector('input[name="userType"]:checked').value;
            
            // Validation
            if (!name || !email || !password || !confirmPassword) {
                showAlert('Please fill in all fields', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showAlert('Passwords do not match', 'error');
                return;
            }
            
            if (password.length < 6) {
                showAlert('Password must be at least 6 characters', 'error');
                return;
            }
            
            // Simulate signup process
            showAlert(`Account created successfully! Welcome ${name} (${userType})`, 'success');
            
            // In a real application, you would make an API call here
            setTimeout(() => {
                window.location.href = userType === 'employer' ? 'post-job.html' : 'find-jobs.html';
            }, 2000);
        });
    }
    
    // File upload functionality
    const uploadArea = document.getElementById('uploadArea');
    const resumeFile = document.getElementById('resumeFile');
    
    if (uploadArea && resumeFile) {
        uploadArea.addEventListener('click', function() {
            resumeFile.click();
        });
        
        resumeFile.addEventListener('change', function(e) {
            const fileName = e.target.files[0] ? e.target.files[0].name : 'No file selected';
            document.querySelector('#uploadArea p').textContent = fileName;
        });
    }
    
    
    const jobPostForm = document.getElementById('jobPostForm');
    if (jobPostForm) {
        jobPostForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showAlert('Job vacancy posted successfully! It will now appear in our listings.', 'success');
            this.reset();
        });
    }
    
    
    const resumeForm = document.getElementById('resumeForm');
    if (resumeForm) {
        resumeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showAlert('Resume uploaded successfully! Employers can now find you in searches.', 'success');
            this.reset();
            if (document.querySelector('#uploadArea p')) {
                document.querySelector('#uploadArea p').textContent = 'Click to upload or drag and drop your resume';
            }
        });
    }
    
    
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showAlert('Searching... Results displayed below.', 'success');
            // In a real app, this would make an API call to get search results
        });
    }
    
    // Highlight active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Helper function to show alerts
    function showAlert(message, type) {
        // Remove existing alerts
        const existingAlert = document.querySelector('.alert');
        if (existingAlert) {
            existingAlert.remove();
        }
        
        // Create alert element
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        alertDiv.textContent = message;
        
        // Insert alert at the top of the form
        const form = document.querySelector('form');
        if (form) {
            form.insertBefore(alertDiv, form.firstChild);
        } else {
            // If no form, insert at top of main content
            const mainContent = document.querySelector('.form-container') || document.querySelector('.login-container');
            if (mainContent) {
                mainContent.insertBefore(alertDiv, mainContent.firstChild);
            }
        }
        
        // Auto-remove alert after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
    
    
    const sampleJobs = [
        {
            id: 1,
            title: "Financial Analyst",
            company: "Cape Town Investments",
            location: "Western Cape",
            type: "Full-time",
            salary: "R45,000 - R60,000",
            description: "We are looking for a financial analyst with strong analytical skills and 3+ years experience in investment analysis.",
            date: "2 days ago"
        },
        {
            id: 2,
            title: "Software Developer",
            company: "Johannesburg Tech Solutions",
            location: "Gauteng",
            type: "Remote",
            salary: "R35,000 - R50,000",
            description: "Join our team developing innovative solutions for South African businesses. Experience with JavaScript and Python required.",
            date: "3 days ago"
        },
        {
            id: 3,
            title: "Marketing Manager",
            company: "Durban Marketing Agency",
            location: "KwaZulu-Natal",
            type: "Full-time",
            salary: "R40,000 - R55,000",
            description: "Lead our marketing team and develop campaigns for major South African brands. Minimum 5 years experience required.",
            date: "5 days ago"
        },
        {
            id: 4,
            title: "Registered Nurse",
            company: "Pretoria Medical Center",
            location: "Gauteng",
            type: "Full-time",
            salary: "R30,000 - R40,000",
            description: "Looking for a qualified nurse with SANC registration and 2+ years experience in a hospital setting.",
            date: "1 day ago"
        },
        {
            id: 5,
            title: "Primary School Teacher",
            company: "Cape Town Primary School",
            location: "Western Cape",
            type: "Contract",
            salary: "R25,000 - R35,000",
            description: "Foundation Phase teacher needed for Grade 3 class. Must have SACE registration and relevant qualifications.",
            date: "4 days ago"
        },
        {
            id: 6,
            title: "Civil Engineer",
            company: "Durban Construction Ltd",
            location: "KwaZulu-Natal",
            type: "Full-time",
            salary: "R50,000 - R70,000",
            description: "Civil engineer with 5+ years experience in infrastructure projects. ECSA registration required.",
            date: "6 days ago"
        }
    ];
    
    
    const sampleCandidates = [
        {
            id: 1,
            name: "Thandiwe Nkosi",
            title: "Marketing Specialist",
            location: "Johannesburg, Gauteng",
            experience: "4 years",
            skills: ["Digital Marketing", "Social Media", "Content Strategy", "SEO", "Google Analytics"],
            qualifications: "BCom Marketing, Google Ads Certified",
            avatar: "TN"
        },
        {
            id: 2,
            name: "Siyabonga Patel",
            title: "Software Engineer",
            location: "Cape Town, Western Cape",
            experience: "6 years",
            skills: ["JavaScript", "Python", "React", "Node.js", "AWS", "Docker"],
            qualifications: "BSc Computer Science, AWS Certified",
            avatar: "SP"
        },
        {
            id: 3,
            name: "Jacobeth van der Merwe",
            title: "Financial Accountant",
            location: "Pretoria, Gauteng",
            experience: "3 years",
            skills: ["SA Taxation", "Financial Reporting", "SAGE", "Excel Advanced", "Auditing"],
            qualifications: "BCom Accounting, SAIPA Articles Completed",
            avatar: "LV"
        },
        {
            id: 4,
            name: "Kagiso Moloi",
            title: "Project Manager",
            location: "Durban, KwaZulu-Natal",
            experience: "8 years",
            skills: ["Agile", "Scrum", "Budget Management", "Team Leadership", "Risk Management"],
            qualifications: "BSc Engineering, PMP Certified",
            avatar: "KM"
        },
        {
            id: 5,
            name: "Nomsa Dlamini",
            title: "HR Manager",
            location: "Johannesburg, Gauteng",
            experience: "7 years",
            skills: ["Recruitment", "Employee Relations", "Performance Management", "Labour Law", "Training"],
            qualifications: "BA Psychology, Postgrad Diploma in HR",
            avatar: "ND"
        },
        {
            id: 6,
            name: "James Petersen",
            title: "Data Analyst",
            location: "Cape Town, Western Cape",
            experience: "5 years",
            skills: ["SQL", "Python", "Power BI", "Excel", "Statistics", "Machine Learning"],
            qualifications: "BSc Statistics, Microsoft Data Analyst Certified",
            avatar: "JP"
        }
    ];
    
    
    const jobListingsContainer = document.querySelector('.job-listings');
    if (jobListingsContainer && window.location.pathname.includes('find-jobs.html')) {
        sampleJobs.forEach(job => {
            const jobCard = document.createElement('div');
            jobCard.className = 'job-card';
            jobCard.innerHTML = `
                <div class="job-type-badge ${job.type.toLowerCase()}">${job.type}</div>
                <h3>${job.title}</h3>
                <div class="job-meta">
                    <span><i class="fas fa-building"></i> ${job.company}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                    <span><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                </div>
                <p class="job-description">${job.description}</p>
                <div class="job-actions">
                    <a href="#" class="btn btn-primary">Apply Now</a>
                    <span class="post-date">Posted ${job.date}</span>
                </div>
            `;
            jobListingsContainer.appendChild(jobCard);
        });
    }
    
    // Load candidate listings on find-candidates.html
    const candidateListingsContainer = document.querySelector('.candidate-listings');
    if (candidateListingsContainer && window.location.pathname.includes('find-candidates.html')) {
        sampleCandidates.forEach(candidate => {
            const candidateCard = document.createElement('div');
            candidateCard.className = 'candidate-card';
            candidateCard.innerHTML = `
                <div class="candidate-header">
                    <div class="candidate-avatar">${candidate.avatar}</div>
                    <div class="candidate-info">
                        <h3>${candidate.name}</h3>
                        <p>${candidate.title}</p>
                        <p><i class="fas fa-map-marker-alt"></i> ${candidate.location} | <i class="fas fa-briefcase"></i> ${candidate.experience}</p>
                    </div>
                </div>
                <div class="skills">
                    ${candidate.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
                <p><strong>Qualifications:</strong> ${candidate.qualifications}</p>
                <div class="job-actions">
                    <a href="#" class="btn btn-secondary">View Profile</a>
                    <a href="#" class="btn btn-primary">Contact</a>
                </div>
            `;
            candidateListingsContainer.appendChild(candidateCard);
        });
    }
});