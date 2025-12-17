document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const form = document.getElementById('securityForm');
    const twoFactorToggle = document.getElementById('twoFactorToggle');
    const twoFactorSetup = document.getElementById('twoFactorSetup');
    const verificationCode = document.getElementById('verificationCode');
    const verifyCodeBtn = document.getElementById('verifyCodeBtn');
    const currentPassword = document.getElementById('currentPassword');
    const newPassword = document.getElementById('newPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    const changeEmailBtn = document.getElementById('changeEmailBtn');
    const logoutAllBtn = document.getElementById('logoutAllBtn');
    const backBtn = document.getElementById('backBtn');
    const continueBtn = document.getElementById('continueBtn');
    const progressFill = document.getElementById('progressFill');
    const currentPercent = document.getElementById('currentPercent');
    
    // Password requirement elements
    const reqLength = document.getElementById('req-length');
    const reqUppercase = document.getElementById('req-uppercase');
    const reqLowercase = document.getElementById('req-lowercase');
    const reqNumber = document.getElementById('req-number');
    const reqSpecial = document.getElementById('req-special');
    
    // State
    let twoFactorEnabled = false;
    let twoFactorVerified = false;
    let passwordStrength = 0;
    let activeSessions = [
        { device: 'Chrome on Windows', type: 'desktop', time: 'Now', current: true },
        { device: 'iPhone 13', type: 'mobile', time: '2 hours ago', current: false },
        { device: 'MacBook Pro', type: 'desktop', time: '3 days ago', current: false }
    ];
    
    // Initialize
    loadSavedData();
    updateProgress();
    updateButtonState();
    setupEventListeners();
    
    // Functions
    function setupEventListeners() {
        // Two-factor toggle
        twoFactorToggle.addEventListener('change', handleTwoFactorToggle);
        
        // Verification code
        verifyCodeBtn.addEventListener('click', verifyTwoFactorCode);
        verificationCode.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                verifyTwoFactorCode();
            }
        });
        
        // Password fields
        newPassword.addEventListener('input', checkPasswordStrength);
        confirmPassword.addEventListener('input', checkPasswordMatch);
        
        // Toggle password visibility
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', function() {
                const targetId = this.getAttribute('data-target');
                const input = document.getElementById(targetId);
                const icon = this.querySelector('i');
                
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.className = 'fas fa-eye-slash';
                } else {
                    input.type = 'password';
                    icon.className = 'fas fa-eye';
                }
            });
        });
        
        // Change email
        changeEmailBtn.addEventListener('click', handleChangeEmail);
        
        // Logout buttons
        logoutAllBtn.addEventListener('click', logoutAllDevices);
        document.querySelectorAll('.btn-logout-device').forEach(btn => {
            btn.addEventListener('click', function() {
                const deviceName = this.closest('.session-item').querySelector('strong').textContent;
                logoutDevice(deviceName);
            });
        });
        
        // Back button
        backBtn.addEventListener('click', handleBack);
        
        // Form submission
        form.addEventListener('submit', handleSubmit);
        
        // Input change events for progress tracking
        [currentPassword, newPassword, confirmPassword].forEach(input => {
            input.addEventListener('input', function() {
                clearError(this);
                updateProgress();
                updateButtonState();
                saveToLocalStorage();
            });
        });
    }
    
    function handleTwoFactorToggle() {
        twoFactorEnabled = this.checked;
        
        if (twoFactorEnabled) {
            twoFactorSetup.style.display = 'block';
            generateQRCode();
        } else {
            twoFactorSetup.style.display = 'none';
            twoFactorVerified = false;
        }
        
        updateProgress();
        updateButtonState();
        saveToLocalStorage();
    }
    
    function generateQRCode() {
        // In a real app, this would generate an actual QR code
        const qrPlaceholder = document.querySelector('.qr-placeholder');
        if (qrPlaceholder) {
            qrPlaceholder.innerHTML = '<i class="fas fa-spinner fa-spin"></i><p>Generating QR Code...</p>';
            
            setTimeout(() => {
                const demoSecret = 'JBSWY3DPEHPK3PXP';
                qrPlaceholder.innerHTML = `
                    <div style="font-family: monospace; font-size: 12px; margin-bottom: 10px;">${demoSecret}</div>
                    <p>Demo Secret Key</p>
                `;
            }, 1500);
        }
    }
    
    function verifyTwoFactorCode() {
        const code = verificationCode.value.trim();
        
        if (!code || code.length !== 6 || !/^\d+$/.test(code)) {
            showError(verificationCode, 'Please enter a valid 6-digit code');
            return;
        }
        
        // In a real app, this would verify with the server
        if (/[123]$/.test(code)) {
            twoFactorVerified = true;
            verificationCode.disabled = true;
            verifyCodeBtn.disabled = true;
            verifyCodeBtn.innerHTML = '<i class="fas fa-check"></i> Verified';
            verifyCodeBtn.style.backgroundColor = '#10b981';
            
            const verificationStep = document.querySelector('.setup-step:last-child');
            const successMsg = document.createElement('p');
            successMsg.className = 'success-message';
            successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Two-factor authentication enabled successfully!';
            successMsg.style.color = '#10b981';
            successMsg.style.marginTop = '10px';
            verificationStep.appendChild(successMsg);
            
            updateProgress();
            updateButtonState();
            saveToLocalStorage();
        } else {
            showError(verificationCode, 'Invalid verification code. Try 123456 or any code ending with 1, 2, or 3 for demo.');
        }
    }
    
    function checkPasswordStrength() {
        const password = newPassword.value;
        let strength = 0;
        
        const hasLength = password.length >= 8;
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        
        updateRequirement(reqLength, hasLength);
        updateRequirement(reqUppercase, hasUppercase);
        updateRequirement(reqLowercase, hasLowercase);
        updateRequirement(reqNumber, hasNumber);
        updateRequirement(reqSpecial, hasSpecial);
        
        if (hasLength) strength += 20;
        if (hasUppercase) strength += 20;
        if (hasLowercase) strength += 20;
        if (hasNumber) strength += 20;
        if (hasSpecial) strength += 20;
        
        passwordStrength = strength;
        
        strengthBar.style.width = strength + '%';
        
        if (strength < 40) {
            strengthBar.style.backgroundColor = '#ff4757';
            strengthText.textContent = 'Weak';
            strengthText.style.color = '#ff4757';
        } else if (strength < 80) {
            strengthBar.style.backgroundColor = '#ffa502';
            strengthText.textContent = 'Medium';
            strengthText.style.color = '#ffa502';
        } else {
            strengthBar.style.backgroundColor = '#10b981';
            strengthText.textContent = 'Strong';
            strengthText.style.color = '#10b981';
        }
        
        checkPasswordMatch();
        updateProgress();
        updateButtonState();
    }
    
    function updateRequirement(element, isValid) {
        if (isValid) {
            element.classList.add('valid');
        } else {
            element.classList.remove('valid');
        }
    }
    
    function checkPasswordMatch() {
        const password = newPassword.value;
        const confirm = confirmPassword.value;
        const errorMsg = document.getElementById('passwordMatchError');
        
        if (confirm && password !== confirm) {
            errorMsg.style.display = 'flex';
            confirmPassword.classList.add('error');
        } else {
            errorMsg.style.display = 'none';
            confirmPassword.classList.remove('error');
        }
    }
    
    function handleChangeEmail() {
        const newEmail = prompt('Enter your new email address:');
        if (newEmail && newEmail.trim() && isValidEmail(newEmail.trim())) {
            const emailDisplay = document.querySelector('.email-address');
            emailDisplay.textContent = newEmail.trim();
            alert('Verification email sent to ' + newEmail.trim() + '. Please check your inbox.');
            saveToLocalStorage();
        } else if (newEmail) {
            alert('Please enter a valid email address.');
        }
    }
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    function logoutDevice(deviceName) {
        if (confirm(`Are you sure you want to logout from ${deviceName}?`)) {
            activeSessions = activeSessions.filter(session => session.device !== deviceName);
            updateSessionsList();
            saveToLocalStorage();
        }
    }
    
    function logoutAllDevices() {
        if (confirm('Are you sure you want to logout from all devices except this one?')) {
            activeSessions = activeSessions.filter(session => session.current);
            updateSessionsList();
            saveToLocalStorage();
            alert('Logged out from all other devices.');
        }
    }
    
    function updateSessionsList() {
        const sessionsContainer = document.querySelector('.sessions-list');
        sessionsContainer.innerHTML = '';
        
        activeSessions.forEach(session => {
            const sessionItem = document.createElement('div');
            sessionItem.className = `session-item ${session.current ? 'current' : ''}`;
            sessionItem.innerHTML = `
                <div class="session-info">
                    <div class="session-device">
                        <i class="fas fa-${session.type === 'mobile' ? 'mobile-alt' : 'desktop'}"></i>
                        <div>
                            <strong>${session.device}</strong>
                            <span>${session.time}</span>
                        </div>
                    </div>
                </div>
                ${session.current ? 
                    '<span class="session-status active">Active</span>' : 
                    '<button type="button" class="btn-logout-device">Logout</button>'
                }
            `;
            
            if (!session.current) {
                const logoutBtn = sessionItem.querySelector('.btn-logout-device');
                logoutBtn.addEventListener('click', function() {
                    logoutDevice(session.device);
                });
            }
            
            sessionsContainer.appendChild(sessionItem);
        });
    }
    
    function updateProgress() {
        // Step 3 (Account Security) contributes 35% to overall progress (85% - 50% = 35%)
        // When step is 100% complete, it adds 35% to overall progress
        const stepCompletion = calculateStepCompletion();
        const overallProgress = Math.round(50 + (stepCompletion * 0.35)); // 50% base + up to 35%
        
        progressFill.style.width = overallProgress + '%';
        currentPercent.textContent = overallProgress + '%';
    }
    
    function calculateStepCompletion() {
        let completed = 0;
        const totalFields = 2; // Password fields are mandatory, 2FA is optional
        
        // Password update counts if all fields are valid
        if (currentPassword.value.trim() && 
            newPassword.value.trim() && 
            confirmPassword.value.trim() &&
            passwordStrength >= 80 &&
            newPassword.value === confirmPassword.value) {
            completed++;
        }
        
        // Two-factor: if enabled, must be verified; if disabled, counts as completed
        if (twoFactorEnabled) {
            if (twoFactorVerified) completed++;
        } else {
            completed++; // Count as completed if disabled
        }
        
        return Math.round((completed / totalFields) * 100);
    }
    
    function updateButtonState() {
        const stepCompletion = calculateStepCompletion();
        
        // Enable button only when step is 100% complete
        if (stepCompletion === 100) {
            continueBtn.disabled = false;
            continueBtn.classList.remove('disabled');
        } else {
            continueBtn.disabled = true;
            continueBtn.classList.add('disabled');
        }
    }
    
    function handleSubmit(e) {
        e.preventDefault();
        
        const errors = validateForm();
        
        if (errors.length > 0) {
            errors.forEach(error => {
                showError(error.element, error.message);
            });
            
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            
            return;
        }
        
        saveToLocalStorage();
        
        continueBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Completing Setup...';
        continueBtn.disabled = true;
        
        setTimeout(() => {
            localStorage.setItem('setupCompleted', 'true');
            localStorage.setItem('step3Completed', 'true');
            
            alert('Setup completed successfully! Your account is now ready.');
            window.location.href = '../dashboard.html';
        }, 1500);
    }
    
    function validateForm() {
        const errors = [];
        
        if (!currentPassword.value.trim()) {
            errors.push({ element: currentPassword, message: 'Please enter your current password' });
        }
        
        if (!newPassword.value.trim()) {
            errors.push({ element: newPassword, message: 'Please enter a new password' });
        } else if (passwordStrength < 80) {
            errors.push({ element: newPassword, message: 'Please use a stronger password' });
        }
        
        if (newPassword.value !== confirmPassword.value) {
            errors.push({ element: confirmPassword, message: 'Passwords do not match' });
        }
        
        if (twoFactorEnabled && !twoFactorVerified) {
            errors.push({ element: verificationCode, message: 'Please verify your two-factor authentication code' });
        }
        
        return errors;
    }
    
    function handleBack() {
        if (hasUnsavedChanges()) {
            if (confirm('You have unsaved changes. Are you sure you want to go back? Changes will be lost.')) {
                window.location.href = 'portfolio.html';
            }
        } else {
            window.location.href = 'portfolio.html';
        }
    }
    
    function hasUnsavedChanges() {
        return currentPassword.value.trim() ||
               newPassword.value.trim() ||
               confirmPassword.value.trim() ||
               twoFactorEnabled ||
               twoFactorVerified;
    }
    
    function saveToLocalStorage() {
        const formData = {
            twoFactorEnabled: twoFactorEnabled,
            twoFactorVerified: twoFactorVerified,
            activeSessions: activeSessions
        };
        
        localStorage.setItem('securityInfo', JSON.stringify(formData));
    }
    
    function loadSavedData() {
        const savedData = localStorage.getItem('securityInfo');
        if (savedData) {
            const data = JSON.parse(savedData);
            
            twoFactorEnabled = data.twoFactorEnabled || false;
            twoFactorVerified = data.twoFactorVerified || false;
            activeSessions = data.activeSessions || activeSessions;
            
            twoFactorToggle.checked = twoFactorEnabled;
            if (twoFactorEnabled) {
                twoFactorSetup.style.display = 'block';
                generateQRCode();
                
                if (twoFactorVerified) {
                    verificationCode.disabled = true;
                    verifyCodeBtn.disabled = true;
                    verifyCodeBtn.innerHTML = '<i class="fas fa-check"></i> Verified';
                    verifyCodeBtn.style.backgroundColor = '#10b981';
                }
            }
            
            updateSessionsList();
        }
    }
    
    function showError(element, message) {
        const errorMsg = element.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.textContent = message;
            errorMsg.style.display = 'flex';
        }
        element.classList.add('error');
        element.classList.add('shake');
        
        setTimeout(() => {
            element.classList.remove('shake');
        }, 500);
    }
    
    function clearError(element) {
        const errorMsg = element.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.style.display = 'none';
        }
        element.classList.remove('error');
    }
    
    window.addEventListener('beforeunload', function(e) {
        if (hasUnsavedChanges()) {
            e.preventDefault();
            e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        }
    });
});