// ===== PORTFOLIO CARD FUNCTIONALITY =====

// Predefined Avatar Options
const PRESET_AVATARS = [
    'https://i.pravatar.cc/150?img=1',
    'https://i.pravatar.cc/150?img=2',
    'https://i.pravatar.cc/150?img=3',
    'https://i.pravatar.cc/150?img=4',
    'https://i.pravatar.cc/150?img=5',
    'https://i.pravatar.cc/150?img=6',
    'https://i.pravatar.cc/150?img=7',
    'https://i.pravatar.cc/150?img=8',
    'https://i.pravatar.cc/150?img=9',
    'https://i.pravatar.cc/150?img=10',
    'https://i.pravatar.cc/150?img=11',
    'https://i.pravatar.cc/150?img=12'
];

// DOM Elements
const editModeBtn = document.getElementById('editModeBtn');
const viewModeBtn = document.getElementById('viewModeBtn');
const changeAvatarBtn = document.getElementById('changeAvatarBtn');
const avatarInput = document.getElementById('avatarInput');
const avatarImg = document.getElementById('avatarImg');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');
const downloadBtn = document.getElementById('downloadBtn');
const shareBtn = document.getElementById('shareBtn');
const statusMessage = document.getElementById('statusMessage');
const skillsContainer = document.getElementById('skillsContainer');
const skillInput = document.getElementById('skillInput');
const avatarModal = document.getElementById('avatarModal');
const avatarGrid = document.getElementById('avatarGrid');
const closeAvatarModal = document.getElementById('closeAvatarModal');
const cancelAvatarModal = document.getElementById('cancelAvatarModal');
const uploadCustomBtn = document.getElementById('uploadCustomBtn');

// All input fields
const inputFields = {
    name: document.getElementById('nameInput'),
    title: document.getElementById('titleInput'),
    email: document.getElementById('emailInput'),
    bio: document.getElementById('bioInput'),
    location: document.getElementById('locationInput'),
    github: document.getElementById('githubInput'),
    linkedin: document.getElementById('linkedinInput'),
    twitter: document.getElementById('twitterInput')
};

let isEditMode = true;
let originalData = {};
let skills = ['JavaScript', 'React', 'UI Design', 'Web Development'];

// ===== INITIALIZE =====
function initializePortfolio() {
    saveOriginalData();
    setupEventListeners();
    renderSkills();
}

function saveOriginalData() {
    originalData = {
        name: inputFields.name.value,
        title: inputFields.title.value,
        email: inputFields.email.value,
        bio: inputFields.bio.value,
        location: inputFields.location.value,
        github: inputFields.github.value,
        linkedin: inputFields.linkedin.value,
        twitter: inputFields.twitter.value,
        avatar: avatarImg.src,
        skills: [...skills]
    };
}

function setupEventListeners() {
    editModeBtn.addEventListener('click', () => setEditMode(true));
    viewModeBtn.addEventListener('click', () => setEditMode(false));
    changeAvatarBtn.addEventListener('click', openAvatarModal);
    avatarInput.addEventListener('change', handleAvatarChange);
    saveBtn.addEventListener('click', handleSave);
    cancelBtn.addEventListener('click', handleCancel);
    downloadBtn.addEventListener('click', handleDownload);
    shareBtn.addEventListener('click', handleShare);

    // Avatar Modal Listeners
    closeAvatarModal.addEventListener('click', closeAvatarModal_Handler);
    cancelAvatarModal.addEventListener('click', closeAvatarModal_Handler);
    uploadCustomBtn.addEventListener('click', () => avatarInput.click());
    avatarModal.addEventListener('click', (e) => {
        if (e.target === avatarModal) closeAvatarModal_Handler();
    });

    // Add click listeners to input fields for inline editing
    Object.values(inputFields).forEach(field => {
        field.addEventListener('click', makeFieldEditable);
    });

    // Skill input
    skillInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addSkill(skillInput.value);
            skillInput.value = '';
        }
    });

    // Remove skill on click
    document.addEventListener('click', (e) => {
        if (e.target.closest('.skill-tag i')) {
            const skillTag = e.target.closest('.skill-tag');
            removeSkill(skillTag.textContent.trim().replace('×', '').trim());
        }
    });
}

// ===== EDIT MODE / VIEW MODE =====
function setEditMode(edit) {
    isEditMode = edit;

    editModeBtn.classList.toggle('active', edit);
    viewModeBtn.classList.toggle('active', !edit);
    saveBtn.style.display = edit ? 'flex' : 'none';
    cancelBtn.style.display = edit ? 'flex' : 'none';
    skillInput.style.display = edit ? 'block' : 'none';

    Object.values(inputFields).forEach(field => {
        if (edit) {
            field.style.cursor = 'text';
        } else {
            field.style.cursor = 'pointer';
            field.readOnly = true;
        }
    });

    if (edit) {
        enableAllFields();
        showStatus('Edit mode enabled', 'info');
    } else {
        disableAllFields();
        showStatus('View mode enabled', 'info');
    }
}

function enableAllFields() {
    Object.values(inputFields).forEach(field => field.readOnly = false);
}

function disableAllFields() {
    Object.values(inputFields).forEach(field => field.readOnly = true);
}

function makeFieldEditable(e) {
    if (!isEditMode) return;
    e.target.focus();
    e.target.select();
}

// ===== AVATAR HANDLING =====
function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showStatus('Image size must be less than 5MB', 'error');
        return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
        showStatus('Please select a valid image file', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
        avatarImg.src = event.target.result;
        closeAvatarModal_Handler();
        showStatus('Avatar updated successfully', 'success');
    };
    reader.onerror = () => {
        showStatus('Error reading file', 'error');
    };
    reader.readAsDataURL(file);
}

// ===== AVATAR MODAL FUNCTIONS =====
function openAvatarModal() {
    renderAvatarGrid();
    avatarModal.classList.add('active');
}

function closeAvatarModal_Handler() {
    avatarModal.classList.remove('active');
}

function renderAvatarGrid() {
    avatarGrid.innerHTML = '';
    PRESET_AVATARS.forEach((avatar, index) => {
        const avatarOption = document.createElement('div');
        avatarOption.className = 'avatar-option';
        if (avatarImg.src.includes(avatar)) {
            avatarOption.classList.add('selected');
        }

        avatarOption.innerHTML = `
            <img src="${avatar}" alt="Avatar ${index + 1}" loading="lazy">
            <div class="checkmark">
                <i class="fas fa-check"></i>
            </div>
        `;

        avatarOption.addEventListener('click', () => selectAvatar(avatar));
        avatarGrid.appendChild(avatarOption);
    });
}

function selectAvatar(avatarUrl) {
    avatarImg.src = avatarUrl;

    // Update selected state
    document.querySelectorAll('.avatar-option.selected').forEach(el => {
        el.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');

    closeAvatarModal_Handler();
    showStatus('Avatar changed successfully', 'success');
}

// ===== SKILLS MANAGEMENT =====
function renderSkills() {
    skillsContainer.innerHTML = '';
    skills.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.innerHTML = `${skill} <i class="fas fa-times"></i>`;
        skillsContainer.appendChild(skillTag);
    });
}

function addSkill(skillName) {
    const trimmed = skillName.trim();
    if (!trimmed) {
        showStatus('Please enter a skill name', 'error');
        return;
    }

    if (skills.includes(trimmed)) {
        showStatus('This skill already exists', 'error');
        return;
    }

    skills.push(trimmed);
    renderSkills();
    showStatus(`Skill "${trimmed}" added`, 'success');
}

function removeSkill(skillName) {
    const index = skills.indexOf(skillName);
    if (index > -1) {
        skills.splice(index, 1);
        renderSkills();
        showStatus(`Skill "${skillName}" removed`, 'success');
    }
}

// ===== SAVE / CANCEL =====
function handleSave() {
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inputFields.email.value)) {
        showStatus('Please enter a valid email address', 'error');
        inputFields.email.focus();
        return;
    }

    // Validate name
    if (inputFields.name.value.trim().length < 2) {
        showStatus('Name must be at least 2 characters', 'error');
        inputFields.name.focus();
        return;
    }

    // Update original data
    saveOriginalData();

    // Switch to view mode
    setEditMode(false);
    showStatus('✓ Profile saved successfully!', 'success');
}

function handleCancel() {
    // Restore original values
    Object.keys(inputFields).forEach(key => {
        inputFields[key].value = originalData[key];
    });

    // Restore avatar
    avatarImg.src = originalData.avatar;

    // Restore skills
    skills = [...originalData.skills];
    renderSkills();

    // Switch to view mode
    setEditMode(false);
    showStatus('Changes cancelled', 'info');
}

// ===== EXPORT / DOWNLOAD =====
function handleDownload() {
    const profileData = {
        name: inputFields.name.value,
        title: inputFields.title.value,
        email: inputFields.email.value,
        bio: inputFields.bio.value,
        location: inputFields.location.value,
        social: {
            github: inputFields.github.value,
            linkedin: inputFields.linkedin.value,
            twitter: inputFields.twitter.value
        },
        skills: skills,
        avatar: avatarImg.src,
        exportedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(profileData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `portfolio-${inputFields.name.value.replace(/\s+/g, '-').toLowerCase()}.json`;
    link.click();

    URL.revokeObjectURL(url);
    showStatus('✓ Profile exported as JSON', 'success');
}

// ===== SHARE =====
function handleShare() {
    const profileText = `
📋 ${inputFields.name.value}
💼 ${inputFields.title.value}
📧 ${inputFields.email.value}
📍 ${inputFields.location.value}

${inputFields.bio.value}

GitHub: ${inputFields.github.value}
LinkedIn: ${inputFields.linkedin.value}
Twitter: ${inputFields.twitter.value}

Skills: ${skills.join(', ')}
    `.trim();

    // Check if Web Share API is available
    if (navigator.share) {
        navigator.share({
            title: `${inputFields.name.value} - Portfolio`,
            text: profileText
        }).catch(err => {
            if (err.name !== 'AbortError') {
                console.error('Error sharing:', err);
            }
        });
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(profileText).then(() => {
            showStatus('Profile copied to clipboard!', 'success');
        }).catch(() => {
            // Last resort: Show alert
            alert(profileText);
            showStatus('Profile displayed (manual copy required)', 'info');
        });
    }
}

// ===== STATUS MESSAGE =====
function showStatus(message, type = 'info') {
    statusMessage.textContent = message;
    statusMessage.className = `status-message show ${type}`;

    setTimeout(() => {
        statusMessage.classList.remove('show');
    }, 3500);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (isEditMode) handleSave();
    }

    // Escape to cancel
    if (e.key === 'Escape' && isEditMode) {
        handleCancel();
    }
});

// ===== ADD EXAMPLE DATA (optional) =====
function loadExampleData() {
    const exampleData = {
        name: 'Sarah Johnson',
        title: 'Senior Product Designer & Creative Developer',
        email: 'sarah.johnson@creative.dev',
        bio: 'Passionate about crafting beautiful digital experiences. Specializing in responsive design and interactive prototypes. Always eager to learn and collaborate on exciting projects.',
        location: 'New York, USA',
        github: 'github.com/sarahjohnson',
        linkedin: 'linkedin.com/in/sarahjohnson',
        twitter: '@sarahdesigns'
    };

    Object.keys(exampleData).forEach(key => {
        if (inputFields[key]) {
            inputFields[key].value = exampleData[key];
        }
    });

    skills = ['UI Design', 'Web Development', 'Figma', 'JavaScript', 'React', 'CSS3', 'User Research'];
    renderSkills();
    saveOriginalData();
    showStatus('Example data loaded', 'info');
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', initializePortfolio);

// Optional: Add this button to your HTML to load example data
window.loadExampleData = loadExampleData;