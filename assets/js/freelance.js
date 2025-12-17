// Handle file upload
document.addEventListener('DOMContentLoaded', function() {
    // File upload functionality
    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.querySelector('.file-input');
    const uploadBtn = document.querySelector('.upload-btn');
    
    if (uploadArea && fileInput && uploadBtn) {
        // Click on upload area or button triggers file input
        uploadArea.addEventListener('click', function(e) {
            if (!e.target.closest('.upload-btn')) {
                fileInput.click();
            }
        });
        
        uploadBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            fileInput.click();
        });
        
        // Handle file selection
        fileInput.addEventListener('change', function(e) {
            if (this.files && this.files[0]) {
                const file = this.files[0];
                const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
                const maxSize = 5 * 1024 * 1024; // 5MB
                
                if (!validTypes.includes(file.type)) {
                    alert('Please upload a valid image file (JPEG, PNG, GIF)');
                    this.value = '';
                    return;
                }
                
                if (file.size > maxSize) {
                    alert('File size must be less than 5MB');
                    this.value = '';
                    return;
                }
                
                // Preview image
                const reader = new FileReader();
                reader.onload = function(e) {
                    uploadArea.innerHTML = `
                        <div class="image-preview">
                            <img src="${e.target.result}" alt="Preview" style="max-width: 150px; max-height: 150px; border-radius: 8px;">
                            <button type="button" class="remove-image" style="margin-top: 10px; background: #ff4757; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer;">
                                Remove Image
                            </button>
                        </div>
                    `;
                    
                    // Add remove functionality
                    const removeBtn = uploadArea.querySelector('.remove-image');
                    removeBtn.addEventListener('click', function() {
                        fileInput.value = '';
                        uploadArea.innerHTML = `
                            <div class="upload-icon">
                                <i class="fas fa-camera"></i>
                            </div>
                            <div class="upload-text">
                                <p>Drag & drop your photo here or</p>
                                <button type="button" class="upload-btn">Browse Files</button>
                            </div>
                        `;
                        // Re-attach event listeners
                        setTimeout(() => {
                            const newUploadBtn = uploadArea.querySelector('.upload-btn');
                            newUploadBtn.addEventListener('click', function(e) {
                                e.stopPropagation();
                                fileInput.click();
                            });
                        }, 100);
                    });
                };
                reader.readAsDataURL(file);
            }
        });
        
        // Drag and drop functionality
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, preventDefaults, false);
        });
        
        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        ['dragenter', 'dragover'].forEach(eventName => {
            uploadArea.addEventListener(eventName, highlight, false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, unhighlight, false);
        });
        
        function highlight() {
            uploadArea.style.borderColor = '#1360B7';
            uploadArea.style.backgroundColor = '#f0f8ff';
        }
        
        function unhighlight() {
            uploadArea.style.borderColor = '#e0e0e0';
            uploadArea.style.backgroundColor = '#fafafa';
        }
        
        uploadArea.addEventListener('drop', handleDrop, false);
        
        function handleDrop(e) {
            const dt = e.dataTransfer;
            const files = dt.files;
            fileInput.files = files;
            fileInput.dispatchEvent(new Event('change'));
        }
    }
    
    // Language addition functionality
    const addLanguageBtn = document.querySelector('.btn-add-language');
    const languagesList = document.querySelector('.languages-list');
    const languageInput = document.querySelector('.language-field input');
    const levelSelect = document.querySelector('.level-field select');
    
    if (addLanguageBtn && languagesList && languageInput && levelSelect) {
        addLanguageBtn.addEventListener('click', function() {
            const language = languageInput.value.trim();
            const level = levelSelect.value;
            
            if (!language) {
                alert('Please enter a language');
                return;
            }
            
            if (!level) {
                alert('Please select a language level');
                return;
            }
            
            // Remove empty message if it exists
            const emptyMessage = languagesList.querySelector('.empty-list-message');
            if (emptyMessage) {
                emptyMessage.remove();
            }
            
            // Add new language item
            const languageItem = document.createElement('div');
            languageItem.className = 'language-item';
            languageItem.style.cssText = `
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px 16px;
                background: white;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                margin-bottom: 8px;
            `;
            
            const levelText = levelSelect.options[levelSelect.selectedIndex].text;
            
            languageItem.innerHTML = `
                <div>
                    <strong>${language}</strong>
                    <span style="color: #666; margin-left: 12px;">${levelText}</span>
                </div>
                <button type="button" class="remove-language" style="background: none; border: none; color: #ff4757; cursor: pointer;">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            // Add remove functionality
            const removeBtn = languageItem.querySelector('.remove-language');
            removeBtn.addEventListener('click', function() {
                languageItem.remove();
                
                // Show empty message if no languages left
                if (!languagesList.querySelector('.language-item')) {
                    languagesList.innerHTML = `
                        <div class="empty-list-message">
                            No languages added yet. Add your first language above.
                        </div>
                    `;
                }
            });
            
            languagesList.appendChild(languageItem);
            
            // Clear inputs
            languageInput.value = '';
            levelSelect.value = '';
        });
    }
    
    // Form validation
    const form = document.getElementById('personalInfoForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const firstName = document.querySelector('input[placeholder="Enter your first name"]');
            const lastName = document.querySelector('input[placeholder="Enter your last name"]');
            const displayName = document.querySelector('input[value="Doneenkordesign_50"]');
            const gender = document.querySelector('.form-select[name="gender"]');
            const description = document.querySelector('.form-textarea');
            
            if (!firstName.value.trim()) {
                alert('Please enter your first name');
                firstName.focus();
                return;
            }
            
            if (!lastName.value.trim()) {
                alert('Please enter your last name');
                lastName.focus();
                return;
            }
            
            if (!displayName.value.trim()) {
                alert('Please enter your display name');
                displayName.focus();
                return;
            }
            
            if (!gender || !gender.value) {
                alert('Please select your gender');
                gender.focus();
                return;
            }
            
            if (!description.value.trim() || description.value.length < 150) {
                alert('Please enter a description with at least 150 characters');
                description.focus();
                return;
            }
            
            // If validation passes, submit the form
            alert('Form submitted successfully!');
            // In real application, you would submit to server here
            // form.submit();
        });
    }
    
    // Back button functionality
    const backBtn = document.querySelector('.btn-back');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to go back? Any unsaved changes will be lost.')) {
                window.history.back();
            }
        });
    }
});