document.addEventListener('DOMContentLoaded', () => {

    /* ================================
       ELEMENT REFERENCES
    ================================= */
    const form = document.getElementById('personalInfoForm');

    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.getElementById('profilePicture');

    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const displayName = document.getElementById('displayName');
    const gender = document.getElementById('gender');
    const description = document.getElementById('description');

    const charCount = document.getElementById('charCount');

    const addLanguageBtn = document.getElementById('addLanguageBtn');
    const languageInput = document.getElementById('languageInput');
    const levelSelect = document.getElementById('levelSelect');
    const languagesList = document.getElementById('languagesList');

    const backBtn = document.getElementById('backBtn');

    /* ================================
       PROFILE IMAGE UPLOAD
    ================================= */
    if (uploadArea && fileInput) {

        uploadArea.addEventListener('click', (e) => {
            if (!e.target.closest('.remove-image')) {
                fileInput.click();
            }
        });

        fileInput.addEventListener('change', () => {
            const file = fileInput.files[0];
            if (!file) return;

            const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
            const maxSize = 5 * 1024 * 1024;

            if (!validTypes.includes(file.type)) {
                alert('Only JPEG, PNG, or GIF allowed');
                fileInput.value = '';
                return;
            }

            if (file.size > maxSize) {
                alert('Image must be under 5MB');
                fileInput.value = '';
                return;
            }

            const reader = new FileReader();
            reader.onload = () => {
                uploadArea.innerHTML = `
                    <div class="image-preview">
                        <img src="${reader.result}" alt="Preview">
                        <button type="button" class="remove-image">Remove Image</button>
                    </div>
                `;
            };
            reader.readAsDataURL(file);
        });

        uploadArea.addEventListener('click', (e) => {
            if (e.target.classList.contains('remove-image')) {
                fileInput.value = '';
                uploadArea.innerHTML = `
                    <div class="upload-icon"><i class="fas fa-camera"></i></div>
                    <div class="upload-text">
                        <p>Drag & drop your photo here or</p>
                        <button type="button" class="upload-btn">Browse Files</button>
                    </div>
                `;
            }
        });

        // Drag & Drop
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(evt => {
            uploadArea.addEventListener(evt, e => {
                e.preventDefault();
                e.stopPropagation();
            });
        });

        uploadArea.addEventListener('dragover', () => {
            uploadArea.classList.add('highlight');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('highlight');
        });

        uploadArea.addEventListener('drop', e => {
            uploadArea.classList.remove('highlight');
            fileInput.files = e.dataTransfer.files;
            fileInput.dispatchEvent(new Event('change'));
        });
    }

    /* ================================
       DESCRIPTION CHARACTER COUNTER
    ================================= */
    if (description && charCount) {
        description.addEventListener('input', () => {
            charCount.textContent = description.value.length;
        });
    }

    /* ================================
       LANGUAGE MANAGEMENT
    ================================= */
    if (addLanguageBtn) {
        addLanguageBtn.addEventListener('click', () => {
            const language = languageInput.value.trim();
            const level = levelSelect.value;

            if (!language || !level) {
                alert('Enter language and select level');
                return;
            }

            const item = document.createElement('div');
            item.className = 'language-item';
            item.innerHTML = `
                <div>
                    <strong>${language}</strong>
                    <span>${levelSelect.options[levelSelect.selectedIndex].text}</span>
                </div>
                <button type="button" class="remove-language">
                    <i class="fas fa-times"></i>
                </button>
            `;

            item.querySelector('.remove-language').addEventListener('click', () => {
                item.remove();
                if (!languagesList.querySelector('.language-item')) {
                    languagesList.innerHTML = `
                        <div class="empty-list-message">
                            No languages added yet. Add your first language above.
                        </div>
                    `;
                }
            });

            const empty = languagesList.querySelector('.empty-list-message');
            if (empty) empty.remove();

            languagesList.appendChild(item);
            languageInput.value = '';
            levelSelect.value = '';
        });
    }

    /* ================================
       FORM SUBMIT VALIDATION
    ================================= */
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();

            if (!firstName.value.trim()) return alert('First name required');
            if (!lastName.value.trim()) return alert('Last name required');
            if (!displayName.value.trim()) return alert('Display name required');
            if (!gender.value) return alert('Please select gender');
            if (!fileInput.files.length) return alert('Profile image required');
            if (description.value.trim().length < 150)
                return alert('Description must be at least 150 characters');

            if (!languagesList.querySelector('.language-item'))
                return alert('Add at least one language');

            // Save progress (optional)
            localStorage.setItem('personalInfoCompleted', 'true');

            // 🚀 NEXT STEP
            window.location.href = 'portfolio.html';
        });
    }

    /* ================================
       BACK BUTTON
    ================================= */
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            if (confirm('Unsaved changes will be lost. Continue?')) {
                window.history.back();
            }
        });
    }

});
