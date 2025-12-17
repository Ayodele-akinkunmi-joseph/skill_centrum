// Theme toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('skillcentrum-theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        if (themeToggle) themeToggle.checked = true;
    }
    
    // Toggle theme
    if (themeToggle) {
        themeToggle.addEventListener('change', function() {
            if (this.checked) {
                body.classList.add('dark-theme');
                localStorage.setItem('skillcentrum-theme', 'dark');
            } else {
                body.classList.remove('dark-theme');
                localStorage.setItem('skillcentrum-theme', 'light');
            }
        });
    }
    
    // Profile icon click
    const profileIcon = document.querySelector('.profile-icon');
    if (profileIcon) {
        profileIcon.addEventListener('click', function() {
            alert('Profile menu would open here');
        });
    }
    
    // Skill cards click
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        card.addEventListener('click', function() {
            const skillName = this.querySelector('.skill-name').textContent;
            alert(`You selected: ${skillName}`);
        });
    });
    
    // Sign in button
    const signinBtn = document.querySelector('.signin-btn');
    if (signinBtn) {
        signinBtn.addEventListener('click', function() {
            alert('Sign in form would open here');
        });
    }
    
    // Join button
    const joinBtn = document.querySelector('.join-btn');
    if (joinBtn) {
        joinBtn.addEventListener('click', function() {
            alert('Join/Sign up form would open here');
        });
    }
    
    // ===== MULTI-STEP MODAL FUNCTIONALITY =====
    const welcomeModal = document.getElementById('welcomeModal');
    
    // Get all modal steps
    const modalSteps = document.querySelectorAll('.modal-step');
    const step1NextBtn = document.getElementById('step1NextBtn');
    const step2BackBtn = document.getElementById('step2BackBtn');
    const step2ContinueBtn = document.getElementById('step2ContinueBtn');
    
    let selectedOption = null;
    
    // Show modal after 8 seconds
    setTimeout(function() {
        if (welcomeModal) {
            welcomeModal.classList.add('active');
            setTimeout(() => {
                welcomeModal.classList.add('slide-up');
            }, 10);
            
            // Prevent scrolling when modal is open
            document.body.style.overflow = 'hidden';
        }
    }, 8000); // 8 seconds delay
    
    // Step 1: Option selection
    const optionCards = document.querySelectorAll('.option-card');
    optionCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all cards
            optionCards.forEach(c => c.classList.remove('selected'));
            
            // Add selected class to clicked card
            this.classList.add('selected');
            
            // Store selected option
            selectedOption = this.getAttribute('data-option');
            
            // Enable Next button
            if (step1NextBtn) {
                step1NextBtn.disabled = false;
            }
        });
    });
    
    // Step 1 Next button
    if (step1NextBtn) {
        step1NextBtn.addEventListener('click', function() {
            if (selectedOption === 'freelancer') {
                // Show Step 2 (Freelancer onboarding)
                goToStep(2);
            } else if (selectedOption === 'client') {
                // For client, redirect directly to client page
                redirectToPage('./client/index.html');
            }
        });
    }
    
    // Step 2 Back button
    if (step2BackBtn) {
        step2BackBtn.addEventListener('click', function() {
            goToStep(1);
        });
    }
    
    // Step 2 Continue button
    if (step2ContinueBtn) {
        step2ContinueBtn.addEventListener('click', function() {
            // Redirect to freelance/index.html
            redirectToPage('./freelance/index.html');
        });
    }
    
    // Function to switch between steps
    function goToStep(stepNumber) {
        // Hide all steps
        modalSteps.forEach(step => {
            step.classList.remove('active');
        });
        
        // Show selected step
        const stepToShow = document.querySelector(`.step-${stepNumber}`);
        if (stepToShow) {
            stepToShow.classList.add('active');
        }
    }
    
    // Function to redirect to page
    function redirectToPage(pageUrl) {
        // Close modal
        if (welcomeModal) {
            welcomeModal.classList.remove('active', 'slide-up');
            document.body.style.overflow = 'auto';
        }
        
        // Save selection to localStorage
        if (selectedOption) {
            localStorage.setItem('user-type', selectedOption);
        }
        
        // Redirect after a small delay for smooth transition
        setTimeout(() => {
            window.location.href = pageUrl;
        }, 300);
    }
    
    // Close modal when clicking outside
    if (welcomeModal) {
        welcomeModal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active', 'slide-up');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && welcomeModal && welcomeModal.classList.contains('active')) {
            welcomeModal.classList.remove('active', 'slide-up');
            document.body.style.overflow = 'auto';
        }
    });
    
    console.log('SkillCentrum loaded! Welcome modal will show in 8 seconds.');
});