document.addEventListener('DOMContentLoaded', () => {

  /* =====================
     HELPER
  ====================== */
  function removeEmptyMessage(container) {
    container.querySelector('.empty-list-message')?.remove();
  }

  function createRemoveButton(onClick) {
    const btn = document.createElement('button');
    btn.className = 'remove-btn';
    btn.innerHTML = '<i class="fas fa-trash"></i>';
    btn.addEventListener('click', onClick);
    return btn;
  }

  /* =====================
     OCCUPATION
  ====================== */
  const occupationInput = document.getElementById('occupationInput');
  const addOccupationBtn = document.getElementById('addOccupationBtn');
  const occupationList = document.getElementById('occupationList');

  addOccupationBtn.addEventListener('click', () => {
    const occupation = occupationInput.value.trim();
    if (!occupation) return alert('Please enter an occupation');

    removeEmptyMessage(occupationList);

    const item = document.createElement('div');
    item.className = 'skill-item';
    item.innerHTML = `
      <div class="skill-info">
        <span class="skill-name">${occupation}</span>
      </div>
    `;
    item.appendChild(createRemoveButton(() => item.remove()));
    occupationList.appendChild(item);

    occupationInput.value = '';
  });

  /* =====================
     SKILLS
  ====================== */
  const skillInput = document.getElementById('skillInput');
  const skillLevel = document.getElementById('skillLevel');
  const addSkillBtn = document.getElementById('addSkillBtn');
  const skillsList = document.getElementById('skillsList');

  addSkillBtn.addEventListener('click', () => {
    const skill = skillInput.value.trim();
    const level = skillLevel.value;

    if (!skill || !level) return alert('Please enter skill and level');

    removeEmptyMessage(skillsList);

    const item = document.createElement('div');
    item.className = 'skill-item';
    item.innerHTML = `
      <div class="skill-info">
        <span class="skill-name">${skill}</span>
        <span class="skill-level">${level}</span>
      </div>
    `;
    item.appendChild(createRemoveButton(() => item.remove()));
    skillsList.appendChild(item);

    skillInput.value = '';
    skillLevel.value = '';
  });

  /* =====================
     EDUCATION
  ====================== */
  const addEducationBtn = document.getElementById('addEducationBtn');
  const educationList = document.getElementById('educationList');

  addEducationBtn.addEventListener('click', () => {
    const country = document.getElementById('educationCountry').value.trim();
    const school = document.getElementById('universityName').value.trim();
    const title = document.getElementById('educationTitle').value.trim();
    const major = document.getElementById('educationMajor').value.trim();
    const year = document.getElementById('educationYear').value.trim();

    if (!school || !year) return alert('University and Year are required');

    removeEmptyMessage(educationList);

    const item = document.createElement('div');
    item.className = 'education-item';
    item.innerHTML = `
      <div class="education-header">
        <h4>${title || 'Education'} - ${year}</h4>
        <button class="remove-education"><i class="fas fa-trash"></i></button>
      </div>
      <div class="education-details">
        <p><strong>School:</strong> ${school}</p>
        <p><strong>Major:</strong> ${major || '-'}</p>
        <p><strong>Country:</strong> ${country || '-'}</p>
      </div>
    `;
    item.querySelector('.remove-education').onclick = () => item.remove();
    educationList.appendChild(item);
  });

  /* =====================
     CERTIFICATION
  ====================== */
  const addCertBtn = document.getElementById('addCertificationBtn');
  const certList = document.getElementById('certificationList');

  addCertBtn.addEventListener('click', () => {
    const name = document.getElementById('certificateName').value.trim();
    const from = document.getElementById('certifiedFrom').value.trim();
    const year = document.getElementById('certificationYear').value.trim();

    if (!name || !year) return alert('Certificate name and year required');

    removeEmptyMessage(certList);

    const item = document.createElement('div');
    item.className = 'certification-item';
    item.innerHTML = `
      <div class="certification-header">
        <h4>${name} (${year})</h4>
        <button class="remove-certification"><i class="fas fa-trash"></i></button>
      </div>
      <div class="certification-details">
        <p><strong>Issued by:</strong> ${from || '-'}</p>
      </div>
    `;
    item.querySelector('.remove-certification').onclick = () => item.remove();
    certList.appendChild(item);
  });

  /* =====================
     FORM SUBMISSION
  ====================== */
  const portfolioForm = document.getElementById('portfolioForm');
  portfolioForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // You can add validation here if needed

    // Proceed to next page
    window.location.href = 'account-security.html'; // change to your next page
  });

});
