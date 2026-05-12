// ========== BACKGROUND IMAGE SLIDER ==========
const backgroundSlider = document.getElementById('backgroundSlider');

// Mobile Background Images (animated slider - vertical formats)
const mobileBackgroundImages = [
    'url("mobile_2.jpg")',
    'url("mobile_3.jpg")',
    'url("mobile_4.jpg")',
    'url("mobile_5.jpg")',
    'url("mobile_6.jpg")',
    'url("anime-style-mythical-dragon-creature_23-2151112866.avif")'
];

// Desktop Background Images (static, for playlist sections)
const desktopBackgroundImages = [
    'url("desktop.jpg")',
    'url("desktop1.jpg")',
    'url("desktop_2.jpg")',
    'url("desktop_3.jpg")',
    'url("desktop_4.jpg")',
    'url("desktop_5.jpg")',
    'url("desktop_6.avif")',
    'url("desktop_7.png")',
    'url("desktop_8.jpg")',
    'url("desktop_9.jpg")'
];

// Get images based on screen size
function getBackgroundImages() {
    return window.innerWidth <= 1024 ? mobileBackgroundImages : desktopBackgroundImages;
}

let backgroundImages = getBackgroundImages();
let currentBgIndex = 0;
let bgTransitionInterval;
let isPageVisible = true;

// Update background images on window resize
window.addEventListener('resize', () => {
    backgroundImages = getBackgroundImages();
    currentBgIndex = 0;
});

// Inject fade keyframes once
(function injectBgStyles() {
    if (document.getElementById('bgFadeStyle')) return;
    const s = document.createElement('style');
    s.id = 'bgFadeStyle';
    s.textContent = `
        @keyframes smoothFadeOut { 0% { opacity: 1; } 100% { opacity: 0; } }
        @keyframes smoothFadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }
        .bg-fade-out { animation: smoothFadeOut 1s ease-in-out forwards; }
        .bg-fade-in { animation: smoothFadeIn 1s ease-in-out forwards; }
    `;
    document.head.appendChild(s);
})();

function updateBackgroundImage() {
    if (!backgroundSlider) return;
    backgroundSlider.style.backgroundImage = backgroundImages[currentBgIndex];
    backgroundSlider.style.backgroundSize = 'cover';
    backgroundSlider.style.backgroundPosition = 'center';
    backgroundSlider.style.backgroundRepeat = 'no-repeat';
    currentBgIndex = (currentBgIndex + 1) % backgroundImages.length;
}

function transitionBackgroundImage() {
    if (!backgroundSlider) return;
    backgroundSlider.classList.add('bg-fade-out');
    setTimeout(() => {
        updateBackgroundImage();
        backgroundSlider.classList.remove('bg-fade-out');
        backgroundSlider.classList.add('bg-fade-in');
        setTimeout(() => backgroundSlider.classList.remove('bg-fade-in'), 1000);
    }, 1000);
}

function startBgTransition() {
    if (!isPageVisible || !backgroundSlider) return;
    updateBackgroundImage();
    backgroundSlider.classList.add('bg-fade-in');
    setTimeout(() => backgroundSlider.classList.remove('bg-fade-in'), 1000);
    if (bgTransitionInterval) clearInterval(bgTransitionInterval);
    // Loop continuously through all images with 5 second display time + 1 second fade = 6 seconds total per image
    bgTransitionInterval = setInterval(() => {
        if (isPageVisible) transitionBackgroundImage();
    }, 6000);
}

function stopBgTransition() {
    if (bgTransitionInterval) {
        clearInterval(bgTransitionInterval);
        bgTransitionInterval = null;
    }
}

document.addEventListener('visibilitychange', () => {
    isPageVisible = !document.hidden;
    isPageVisible ? startBgTransition() : stopBgTransition();
});

// ========== ANIME DATABASE ==========
const animeList = [{
        id: 1,
        title: "Demon Slayer",
        image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
        rating: 8.9,
        synopsis: "Tanjiro Kamado, a kind-hearted boy, becomes a demon slayer after his family is slaughtered and his sister turns into a demon.",
        fullSynopsis: "Tanjiro sets out on a dangerous journey to find a cure for his sister Nezuko and avenge his family. Packed with breathtaking sword fights and emotional depth.",
        genre: "Action",
        episodes: 44,
        watchLink: "https://www.youtube.com/embed/VQGCKyvzIM4?autoplay=1"
    },
    {
        id: 2,
        title: "Attack on Titan",
        image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
        rating: 9.1,
        synopsis: "Humanity lives within walled cities to protect themselves from terrifying Titans. Eren Yeager joins the fight.",
        fullSynopsis: "After witnessing the horror of Titans, Eren vows to eradicate every last one. The truth behind the walls will shake reality.",
        genre: "Action",
        episodes: 87,
        watchLink: "https://www.youtube.com/embed/MGRmR4R3Yuw?autoplay=1"
    },
    {
        id: 3,
        title: "Jujutsu Kaisen",
        image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
        rating: 8.8,
        synopsis: "Yuji Itadori swallows a cursed object and becomes host to a powerful Curse. He joins Jujutsu High to fight evil spirits.",
        fullSynopsis: "Epic battles, unique cursed techniques, and an unforgettable cast. Yuji's journey to exorcise curses begins.",
        genre: "Action",
        episodes: 47,
        watchLink: "https://www.youtube.com/embed/pCLJH_s3PGQ?autoplay=1"
    },
    {
        id: 4,
        title: "Spirited Away",
        image: "https://cdn.myanimelist.net/images/anime/6/79597.jpg",
        rating: 8.9,
        synopsis: "Chihiro enters a mysterious spirit world and works at a bathhouse to save her parents.",
        fullSynopsis: "Studio Ghibli masterpiece. A magical, surreal journey full of imagination and emotional resonance.",
        genre: "Fantasy",
        episodes: 1,
        watchLink: "https://www.youtube.com/embed/ByXuk9QrhA4?autoplay=1"
    },
    {
        id: 5,
        title: "One Punch Man",
        image: "https://cdn.myanimelist.net/images/anime/12/76056.jpg",
        rating: 8.7,
        synopsis: "Saitama can defeat any enemy with a single punch, but his overwhelming strength leads to existential boredom.",
        fullSynopsis: "Action-comedy about a hero who seeks a worthy opponent. Hilarious and beautifully animated.",
        genre: "Comedy",
        episodes: 24,
        watchLink: "https://www.youtube.com/embed/Poo-7mzMlSc?autoplay=1"
    },
    {
        id: 6,
        title: "Fullmetal Alchemist: Brotherhood",
        image: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg",
        rating: 9.2,
        synopsis: "Two brothers use alchemy in search of the Philosopher's Stone to restore their bodies after a failed transmutation.",
        fullSynopsis: "A masterpiece of storytelling with themes of sacrifice and redemption, and epic world-building.",
        genre: "Drama",
        episodes: 64,
        watchLink: "https://www.youtube.com/embed/u6KXgjLqSTg?autoplay=1"
    },
    {
        id: 7,
        title: "My Neighbor Totoro",
        image: "https://cdn.myanimelist.net/images/anime/4/75923.jpg",
        rating: 8.7,
        synopsis: "Two sisters move to the countryside and discover magical creatures including the giant Totoro.",
        fullSynopsis: "A heartwarming Studio Ghibli classic about childhood wonder, family, and forest spirits.",
        genre: "Fantasy",
        episodes: 1,
        watchLink: "https://www.netflix.com/my-neighbor-totoro"
    },
    {
        id: 8,
        title: "Death Note",
        image: "https://cdn.myanimelist.net/images/anime/9/9453.jpg",
        rating: 9.0,
        synopsis: "A genius student gains the power to kill anyone by writing their name in a supernatural notebook.",
        fullSynopsis: "A psychological thriller about justice, morality, and a deadly game of cat and mouse.",
        genre: "Supernatural",
        episodes: 37,
        watchLink: "https://www.crunchyroll.com/death-note"
    }
];

// ========== PAGE ELEMENTS ==========
const pages = {
    landing: document.getElementById('landingPage'),
    browse: document.getElementById('browsePage'),
    details: document.getElementById('detailsPage'),
    login: document.getElementById('loginPage'),
    signup: document.getElementById('signupPage'),
    profile: document.getElementById('profilePage'),
    ai: document.getElementById('aiPage'),
    freeWatch: document.getElementById('freeWatchPage')
};

const navBtns = {
    home: document.getElementById('homeNavBtn'),
    browse: document.getElementById('browseNavBtn'),
    ai: document.getElementById('aiNavBtn'),
    join: document.getElementById('joinNavBtn'),
    profile: document.getElementById('profileNavBtn'),
    freeAnime: document.getElementById('freeAnimeNavBtn')
};

const landingBtns = {
    browse: document.getElementById('browseBtn'),
    join: document.getElementById('joinBtn')
};

const authForms = {
    login: document.getElementById('loginForm'),
    signup: document.getElementById('signupForm')
};

const authLinks = {
    toSignupFromLogin: document.getElementById('toSignupFromLogin'),
    toLoginFromSignup: document.getElementById('toLoginFromSignup')
};

const cardsContainer = document.getElementById('cardsContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const dynamicDetailsDiv = document.getElementById('dynamicDetails');
const navMenu = document.getElementById('navMenu');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const videoModal = document.getElementById('videoModal');
const closeModalBtn = document.getElementById('closeModal');
const modalVideo = document.getElementById('modalVideo');
const videoTitle = document.getElementById('videoTitle');

let currentFilteredAnimes = [...animeList];
let currentUser = null;

// ========== HELPERS ==========
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function(m) {
        const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
        return map[m];
    });
}

function showToast(message, duration = 3000) {
    let toast = document.querySelector('.toast-message');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast-message';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// ========== MOBILE MENU ==========
function openMenu() {
    if (navMenu) {
        navMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeMenu() {
    if (navMenu) {
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function toggleMenu() {
    if (navMenu) {
        if (navMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    }
}

// ========== PAGE NAVIGATION ==========
function showPage(pageName) {
    Object.values(pages).forEach(p => {
        if (p) {
            p.classList.remove('active-page');
            p.classList.add('hidden-page');
        }
    });
    if (pages[pageName]) {
        pages[pageName].classList.remove('hidden-page');
        pages[pageName].classList.add('active-page');
    }
    updateNavStyles(pageName);
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateNavStyles(activePage) {
    Object.values(navBtns).forEach(b => {
        if (b) b.classList.remove('active');
    });
    const map = {
        landing: 'home',
        browse: 'browse',
        ai: 'ai',
        profile: 'profile',
        freeWatch: 'freeAnime'
    };
    if (map[activePage] && navBtns[map[activePage]]) {
        navBtns[map[activePage]].classList.add('active');
    }
}

// ========== AUTH STATE ==========
function loadUserFromStorage() {
    try {
        const stored = localStorage.getItem('animeUser');
        currentUser = stored ? JSON.parse(stored) : null;
    } catch (e) {
        currentUser = null;
    }
}

function saveUserToStorage(user) {
    localStorage.setItem('animeUser', JSON.stringify(user));
}

function updateAuthUI() {
    const loggedIn = !!currentUser;
    const joinNavBtn = document.getElementById('joinNavBtn');
    const profileDisplayName = document.getElementById('profileDisplayName');
    if (joinNavBtn) joinNavBtn.style.display = loggedIn ? 'none' : 'flex';
    if (navBtns.profile) navBtns.profile.style.display = loggedIn ? 'flex' : 'none';
    if (profileDisplayName && loggedIn) {
        profileDisplayName.textContent = currentUser.username || 'Profile';
    }
}

function showProfilePage() {
    if (currentUser) {
        const usernameEl = document.getElementById('profileUsername');
        const emailEl = document.getElementById('profileEmail');
        const memberSinceEl = document.getElementById('memberSince');
        const avatarImgEl = document.getElementById('profileAvatarImg');
        const avatarDefaultEl = document.getElementById('profileAvatarDefault');

        if (usernameEl) usernameEl.textContent = currentUser.username || 'User';
        if (emailEl) emailEl.textContent = currentUser.email || '';
        if (memberSinceEl) memberSinceEl.textContent = currentUser.joined || new Date().toLocaleDateString();

        // Handle custom avatar
        if (currentUser.avatarUrl && avatarImgEl) {
            avatarImgEl.src = currentUser.avatarUrl;
            avatarImgEl.style.display = 'block';
            if (avatarDefaultEl) avatarDefaultEl.style.display = 'none';
        } else {
            if (avatarImgEl) avatarImgEl.style.display = 'none';
            if (avatarDefaultEl) avatarDefaultEl.style.display = 'flex';
        }

        showPage('profile');
    } else {
        showToast('Please login first!');
        showPage('login');
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('animeUser');
    updateAuthUI();
    showToast('Logged out successfully!');
    showPage('landing');
}

// ========== VIDEO MODAL ==========
function getYouTubeId(title) {
    const ids = {
        "Demon Slayer": "VQGCKyvzIM4",
        "Attack on Titan": "MGRmR4R3Yuw",
        "Jujutsu Kaisen": "pCLJH_s3PGQ",
        "Spirited Away": "ByXuk9QrhA4",
        "One Punch Man": "Poo-7mzMlSc",
        "Fullmetal Alchemist: Brotherhood": "u6KXgjLqSTg",
        "My Neighbor Totoro": "92a7Hj0ijLs",
        "Death Note": "NlJZ-YgAt-c"
    };
    return ids[title] || "dQw4w9WgXcQ";
}

function showVideoModal(title, src) {
    if (!videoModal || !modalVideo || !videoTitle) return;
    videoTitle.textContent = title;
    modalVideo.src = src;
    videoModal.classList.remove('hidden-modal');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    if (!videoModal || !modalVideo) return;
    videoModal.classList.add('hidden-modal');
    if (modalVideo.src) {
        modalVideo.src = '';
    }
    document.body.style.overflow = '';
}

// ========== BROWSE / CARDS ==========
function renderBrowseCards(animeArray) {
    if (!cardsContainer) return;
    if (!animeArray.length) {
        cardsContainer.innerHTML = '<div class="no-results"><i class="fas fa-skull"></i> No anime found... try another search</div>';
        return;
    }
    cardsContainer.innerHTML = animeArray.map(function(a) {
        return `
            <div class="anime-card" data-id="${a.id}">
                <img class="card-img" src="${a.image}" alt="${escapeHtml(a.title)}"
                     onerror="this.src='https://via.placeholder.com/300x200?text=Anime'">
                <div class="card-content">
                    <div class="card-title">
                        <span>${escapeHtml(a.title)}</span>
                        <span class="rating"><i class="fas fa-star"></i> ${a.rating}</span>
                    </div>
                    <div class="card-synopsis">${escapeHtml(a.synopsis)}</div>
                    <button class="watch-btn" data-id="${a.id}"><i class="fas fa-play-circle"></i> Watch Trailer</button>
                </div>
            </div>
        `;
    }).join('');
    attachCardListeners();
}

function attachCardListeners() {
    document.querySelectorAll('.anime-card').forEach(function(card) {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.watch-btn')) {
                const id = parseInt(card.dataset.id);
                showDetailsWithAnime(id);
            }
        });
    });
    document.querySelectorAll('.watch-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const anime = animeList.find(function(a) {
                return a.id === parseInt(btn.dataset.id);
            });
            if (anime) {
                showVideoModal(anime.title, 'https://www.youtube.com/embed/' + getYouTubeId(anime.title) + '?autoplay=1');
            }
        });
    });
}

function showDetailsWithAnime(id) {
    const anime = animeList.find(function(a) {
        return a.id === id;
    });
    if (!anime || !dynamicDetailsDiv) return;
    dynamicDetailsDiv.innerHTML = `
        <div class="detail-header">
            <img class="detail-poster" src="${anime.image}" alt="${escapeHtml(anime.title)}"
                 onerror="this.src='https://via.placeholder.com/240x340?text=Cover'">
            <div class="detail-info">
                <h2><i class="fas fa-film"></i> ${escapeHtml(anime.title)}</h2>
                <div class="detail-meta">
                    <span><i class="fas fa-star"></i> ${anime.rating}</span>
                    <span><i class="fas fa-tags"></i> ${escapeHtml(anime.genre)}</span>
                    <span><i class="fas fa-list-ol"></i> ${anime.episodes} eps</span>
                </div>
                <div class="detail-synopsis">
                    <strong><i class="fas fa-quote-left"></i> Synopsis</strong><br><br>
                    ${escapeHtml(anime.fullSynopsis)}
                </div>
                <div class="detail-buttons">
                    <a href="${anime.watchLink}" target="_blank" class="watch-btn"
                       style="display:inline-flex;width:auto;padding:0.7rem 1.5rem;text-decoration:none;">
                        <i class="fas fa-play-circle"></i> Watch Free
                    </a>
                    <button class="watch-btn trailer-btn" data-id="${anime.id}"
                            style="background:#e74c3c;width:auto;padding:0.7rem 1.5rem;">
                        <i class="fas fa-play"></i> Trailer
                    </button>
                    <button id="backToBrowseBtn" class="back-home">
                        <i class="fas fa-arrow-left"></i> Back
                    </button>
                </div>
            </div>
        </div>
    `;
    const trailerBtn = document.querySelector('.trailer-btn');
    if (trailerBtn) {
        trailerBtn.addEventListener('click', function() {
            showVideoModal(anime.title, 'https://www.youtube.com/embed/' + getYouTubeId(anime.title) + '?autoplay=1');
        });
    }
    const backBtn = document.getElementById('backToBrowseBtn');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            showPage('browse');
            renderBrowseCards(currentFilteredAnimes);
        });
    }
    showPage('details');
}

function performSearch() {
    const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    if (q === '') {
        currentFilteredAnimes = [...animeList];
    } else {
        currentFilteredAnimes = animeList.filter(function(a) {
            return a.title.toLowerCase().includes(q);
        });
    }
    renderBrowseCards(currentFilteredAnimes);
}

// ========== AUTH FORM HANDLING ==========
function handleLoginSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    if (email && password) {
        currentUser = {
            username: email.split('@')[0],
            email: email,
            joined: new Date().toLocaleDateString()
        };
        saveUserToStorage(currentUser);
        updateAuthUI();
        if (authForms.login) authForms.login.reset();
        showToast('Welcome back, ' + currentUser.username + '!');
        showPage('landing');
    } else {
        showToast('Please fill in all fields!');
    }
}

function handleSignupSubmit(e) {
    e.preventDefault();
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    if (password !== confirm) {
        showToast('Passwords do not match!');
        return;
    }
    if (username && email && password) {
        currentUser = {
            username: username,
            email: email,
            joined: new Date().toLocaleDateString()
        };
        saveUserToStorage(currentUser);
        updateAuthUI();
        if (authForms.signup) authForms.signup.reset();
        showToast('Account created! Welcome, ' + username + '!');
        showProfilePage();
    } else {
        showToast('Please fill in all fields!');
    }
}

// ========== AI FEATURES ==========
const aiExplanations = {
    "Action-Intense": "Based on your love for intense action, here are anime packed with breathtaking battles! ⚔️",
    "Action-Mysterious": "Action meets mystery — these anime blend combat with deep plot twists. 🔍",
    "Drama-Emotional": "These emotional dramas will tug at your heartstrings with compelling characters. 😢",
    "Fantasy-Relaxing": "Beautiful fantasy worlds to unwind in — perfect for a relaxing evening! 🧚",
    "Comedy-Fun": "Pure entertainment — these anime will keep you laughing throughout! 😂",
    "Supernatural-Dark": "Dark supernatural tales with creepy atmospheres and complex characters. 👻",
    "Adventure-Fun": "Epic adventures filled with exploration, discovery, and laughs! 🗺️"
};

function getAIRecommendations() {
    const selectedGenre = document.querySelector('.choice-btn.selected');
    const selectedMood = document.querySelector('.mood-btn.selected');

    if (!selectedGenre || !selectedMood) {
        showToast('Please select both a genre and a mood!');
        return;
    }

    const genre = selectedGenre.dataset.genre;
    const mood = selectedMood.dataset.mood;
    const key = genre + '-' + mood;
    const explanation = aiExplanations[key] || "Here are some great anime picks for you! ✨";

    let recommendations = animeList.filter(function(a) {
        return a.genre === genre;
    });

    if (recommendations.length === 0) {
        recommendations = [...animeList].sort(function() {
            return 0.5 - Math.random();
        }).slice(0, 4);
    }

    if (recommendations.length > 4) {
        recommendations = recommendations.sort(function() {
            return 0.5 - Math.random();
        }).slice(0, 4);
    }

    const aiRecsDiv = document.getElementById('aiRecommendations');
    const aiExplanationDiv = document.getElementById('aiExplanation');
    const aiCardsContainer = document.getElementById('aiRecCardsContainer');

    if (aiExplanationDiv) aiExplanationDiv.textContent = explanation;

    if (aiCardsContainer) {
        aiCardsContainer.innerHTML = recommendations.map(function(a) {
            return `
                <div class="anime-card" data-id="${a.id}">
                    <img class="card-img" src="${a.image}" alt="${escapeHtml(a.title)}"
                         onerror="this.src='https://via.placeholder.com/300x200?text=Anime'">
                    <div class="card-content">
                        <div class="card-title">
                            <span>${escapeHtml(a.title)}</span>
                            <span class="rating"><i class="fas fa-star"></i> ${a.rating}</span>
                        </div>
                        <div class="card-synopsis">${escapeHtml(a.synopsis)}</div>
                        <button class="watch-btn" data-id="${a.id}"><i class="fas fa-play-circle"></i> Watch Trailer</button>
                    </div>
                </div>
            `;
        }).join('');

        // Attach listeners for the new cards
        document.querySelectorAll('#aiRecCardsContainer .watch-btn').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const anime = animeList.find(function(a) {
                    return a.id === parseInt(btn.dataset.id);
                });
                if (anime) {
                    showVideoModal(anime.title, 'https://www.youtube.com/embed/' + getYouTubeId(anime.title) + '?autoplay=1');
                }
            });
        });

        document.querySelectorAll('#aiRecCardsContainer .anime-card').forEach(function(card) {
            card.addEventListener('click', function(e) {
                if (!e.target.closest('.watch-btn')) {
                    showDetailsWithAnime(parseInt(card.dataset.id));
                }
            });
        });
    }

    if (aiRecsDiv) {
        aiRecsDiv.classList.remove('hidden');
        aiRecsDiv.scrollIntoView({ behavior: 'smooth' });
    }
}

// ========== CHATBOT ==========
const chatbotResponses = {
    "recommend": "Go to 'AI Picks' in the menu to get personalized recommendations! 🎯",
    "best": "My top picks: Demon Slayer, Attack on Titan, and Fullmetal Alchemist: Brotherhood! ⭐",
    "action": "For action: Demon Slayer, Attack on Titan, and Jujutsu Kaisen are amazing! 💥",
    "anime": "Anime is awesome! Each series tells unique stories with incredible animation. 🎬",
    "genre": "What genre do you like? Action, Drama, Fantasy, Comedy, Supernatural, or Adventure? 🎭",
    "episode": "Episodes vary — some anime are movies (1 episode), others have 87+. Check each title! 📺",
    "watch": "Browse all anime in the 'Browse' section or use 'AI Picks' for recommendations! 🍿",
    "help": "Try asking about: recommendations, best anime, action, genres, episodes, or where to watch! 🤖",
    "default": "Great question! Check the 'AI Picks' section for detailed recommendations. Need help? Just ask! 🌟"
};

function addChatbotMessage(text, isUser) {
    const chatMessages = document.getElementById('chatbotMessages');
    if (!chatMessages) return;
    const div = document.createElement('div');
    div.className = 'message ' + (isUser ? 'user-message' : 'bot-message');
    div.innerHTML = '<p>' + escapeHtml(text) + '</p>';
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIChatResponse(input) {
    const lowerInput = input.toLowerCase();
    for (let key in chatbotResponses) {
        if (lowerInput.includes(key)) {
            return chatbotResponses[key];
        }
    }
    return chatbotResponses.default;
}

function toggleChatbot() {
    const chatbot = document.getElementById('aiChatbot');
    const toggleBtn = document.getElementById('chatbotToggle');
    if (chatbot) chatbot.classList.toggle('active');
    if (toggleBtn) toggleBtn.classList.toggle('active');
}

function sendChatMessage() {
    const input = document.getElementById('chatbotInput');
    if (input && input.value.trim()) {
        const message = input.value.trim();
        addChatbotMessage(message, true);
        setTimeout(function() {
            const response = generateAIChatResponse(message);
            addChatbotMessage(response, false);
        }, 500);
        input.value = '';
    }
}

// ========== LOAD FREE ANIMES ==========
async function loadFreeAnimes() {
    const container = document.getElementById('freeCardsContainer');
    if (!container) return;
    
    container.innerHTML = '<div style="color: white; text-align: center; width: 100%;">Loading...</div>';
    
    try {
        const res = await fetch('/api/animes');
        const animes = await res.json();
        
        if (animes.length === 0) {
            container.innerHTML = '<div style="color: white; text-align: center; width: 100%;">No free anime added yet. Check back later!</div>';
            return;
        }
        
        container.innerHTML = animes.map(a => `
            <div class="anime-card" data-free-id="${a.id}">
                <img class="card-img" src="${a.image}" alt="${escapeHtml(a.title)}"
                     onerror="this.src='https://via.placeholder.com/300x200?text=Anime'">
                <div class="card-content">
                    <div class="card-title">
                        <span>${escapeHtml(a.title)}</span>
                        <span class="rating"><i class="fas fa-star"></i> ${a.rating}</span>
                    </div>
                    <div class="card-synopsis" style="margin-bottom: 10px;">${escapeHtml(a.synopsis)}</div>
                    <a href="${escapeHtml(a.videoUrl)}" target="_blank" class="watch-btn" style="text-decoration: none; display: inline-block; text-align: center;"><i class="fas fa-play"></i> Watch Video</a>
                </div>
            </div>
        `).join('');
    } catch (err) {
        container.innerHTML = '<div style="color: red; text-align: center; width: 100%;">Error loading free anime.</div>';
    }
}

// ========== INIT EVENT LISTENERS ==========
function initializeEventListeners() {
    // Nav buttons
    if (navBtns.home) navBtns.home.addEventListener('click', function() { showPage('landing'); });
    if (navBtns.browse) navBtns.browse.addEventListener('click', function() {
        showPage('browse');
        renderBrowseCards(currentFilteredAnimes);
    });
    if (navBtns.ai) navBtns.ai.addEventListener('click', function() { showPage('ai'); });
    if (navBtns.freeAnime) navBtns.freeAnime.addEventListener('click', function() { 
        showPage('freeWatch'); 
        loadFreeAnimes();
    });
    if (navBtns.profile) navBtns.profile.addEventListener('click', function() { showProfilePage(); });

    // Navbar Join button
    const joinNavBtn = document.getElementById('joinNavBtn');
    if (joinNavBtn) joinNavBtn.addEventListener('click', function() { showPage('signup'); });

    // Landing buttons
    if (landingBtns.browse) landingBtns.browse.addEventListener('click', function() {
        showPage('browse');
        renderBrowseCards(currentFilteredAnimes);
    });
    if (landingBtns.join) landingBtns.join.addEventListener('click', function() { showPage('signup'); });

    // Auth forms
    if (authForms.login) authForms.login.addEventListener('submit', handleLoginSubmit);
    if (authForms.signup) authForms.signup.addEventListener('submit', handleSignupSubmit);

    // Auth links
    if (authLinks.toSignupFromLogin) {
        authLinks.toSignupFromLogin.addEventListener('click', function(e) {
            e.preventDefault();
            showPage('signup');
        });
    }
    if (authLinks.toLoginFromSignup) {
        authLinks.toLoginFromSignup.addEventListener('click', function(e) {
            e.preventDefault();
            showPage('login');
        });
    }

    // Search
    if (searchBtn) searchBtn.addEventListener('click', performSearch);
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') performSearch();
        });
    }

    // Mobile menu toggle
    if (mobileMenuToggle) mobileMenuToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking outside
    if (navMenu) {
        navMenu.addEventListener('click', function(e) {
            if (e.target === navMenu) closeMenu();
        });
    }

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMenu();
            if (videoModal && !videoModal.classList.contains('hidden-modal')) closeVideoModal();
        }
    });

    // Video modal close
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeVideoModal);
    if (videoModal) {
        videoModal.addEventListener('click', function(e) {
            if (e.target === videoModal) closeVideoModal();
        });
    }

    // AI Quiz genre buttons
    document.querySelectorAll('.choice-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.choice-btn').forEach(function(b) {
                b.classList.remove('selected');
            });
            btn.classList.add('selected');
        });
    });

    // AI Quiz mood buttons
    document.querySelectorAll('.mood-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.mood-btn').forEach(function(b) {
                b.classList.remove('selected');
            });
            btn.classList.add('selected');
        });
    });

    const getRecsBtn = document.getElementById('getAIRecsBtn');
    if (getRecsBtn) getRecsBtn.addEventListener('click', getAIRecommendations);

    // Chatbot
    const chatbotToggle = document.getElementById('chatbotToggle');
    if (chatbotToggle) chatbotToggle.addEventListener('click', toggleChatbot);

    const closeChatbot = document.getElementById('closeChatbot');
    if (closeChatbot) closeChatbot.addEventListener('click', toggleChatbot);

    const sendChatBtn = document.getElementById('sendChatBtn');
    if (sendChatBtn) sendChatBtn.addEventListener('click', sendChatMessage);

    const chatbotInput = document.getElementById('chatbotInput');
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendChatMessage();
        });
    }

    // Playlist buttons
    document.querySelectorAll('.video-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const title = btn.closest('.playlist-overlay').querySelector('h4').textContent;
            const anime = animeList.find(a => a.title === title);
            if (anime) {
                const videoId = getYouTubeId(title);
                const videoSrc = `https://www.youtube.com/embed/${videoId}`;
                showVideoModal(title, videoSrc);
            }
        });
    });

    document.querySelectorAll('.show-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const title = btn.closest('.playlist-overlay').querySelector('h4').textContent;
            const anime = animeList.find(a => a.title === title);
            if (anime) {
                showDetailsWithAnime(anime.id);
                window.scrollTo(0, 0);
            }
        });
    });
}

// ========== BOOT ==========
document.addEventListener('DOMContentLoaded', function() {
    loadUserFromStorage();
    updateAuthUI();
    initializeEventListeners();
    showPage('landing');
    currentFilteredAnimes = [...animeList];
    startBgTransition();
});
// ========== CONTINUATION - CHATBOT & AI ENHANCEMENTS ==========

// Enhanced chatbot response system with more personality
const enhancedChatbotResponses = {
    // Greetings
    "hello": "Hey there! 👋 Ready to explore some amazing anime? How can I help you today?",
    "hi": "Hi! 🎉 Welcome to AnimeStream! Ask me anything about anime!",
    "hey": "Hey! 👋 What anime adventure are you looking for today?",

    // Recommendations
    "recommend": "🎯 For personalized recommendations, visit the 'AI Picks' page! Select your favorite genre and mood, and I'll find the perfect anime for you!",
    "suggest": "Looking for suggestions? 🔥 Try Demon Slayer for action, Spirited Away for fantasy, or Death Note for mystery!",
    "suggestion": "My top suggestion: Fullmetal Alchemist: Brotherhood - it's a masterpiece with 9.2 rating! ⭐",

    // Top picks
    "best anime": "🏆 Top rated in our collection: Fullmetal Alchemist: Brotherhood (9.2), Attack on Titan (9.1), and Death Note (9.0)!",
    "favorite": "I personally love Demon Slayer! The animation is breathtaking and the story is so emotional. 😭✨",

    // Genre specific
    "action": "⚔️ Action-packed anime: Demon Slayer, Attack on Titan, Jujutsu Kaisen - all have incredible fight scenes!",
    "fantasy": "🧚 Fantasy anime: Spirited Away, My Neighbor Totoro, and Fullmetal Alchemist will transport you to magical worlds!",
    "comedy": "😂 Need laughs? One Punch Man is hilarious! The satire and action comedy are top-tier!",
    "drama": "😢 Emotional dramas: Fullmetal Alchemist: Brotherhood will make you cry and cheer!",
    "supernatural": "👻 Dark supernatural: Death Note is a psychological thriller you won't forget!",
    "adventure": "🗺️ Adventure awaits! Spirited Away and Demon Slayer have incredible journeys!",

    // Watch related
    "watch": "📺 To watch any anime, go to the Browse page, click on any card, and hit 'Watch Official' to stream on Crunchyroll, Netflix, or HBO Max!",
    "streaming": "🌊 Streaming platforms: Crunchyroll (most anime), Netflix (select titles), HBO Max (Ghibli films)!",
    "trailer": "🎬 Each anime card has a 'Watch Trailer' button - click it to see previews on YouTube!",

    // Episodes
    "episode": "📊 Episode counts vary: Attack on Titan has 87 episodes, Demon Slayer has 44, while movies like Spirited Away have 1 long episode!",
    "how many episodes": "Check the details page for each anime - it shows total episodes under the title! 📺",

    // Help
    "help": "🤖 I can help you with:\n• Anime recommendations\n• Genre information\n• Where to watch\n• Episode counts\n• Trailer links\n\nJust ask away!",
    "commands": "💬 Try asking: 'recommend anime', 'best action anime', 'where to watch', or 'help'!",

    // About platform
    "about": "🎌 AnimeStream is your ultimate anime destination! Browse, get AI recommendations, and watch trailers - all in one place!",
    "features": "✨ Features: Browse anime, AI-powered recommendations, video trailers, user profiles, and an AI chatbot assistant!",

    // Fun facts
    "fact": "💡 Did you know? 'Spirited Away' won the Academy Award for Best Animated Feature in 2003 - the first non-English film to do so!",
    "trivia": "🎯 Fun fact: One Punch Man was originally a webcomic created by an artist using the pseudonym 'One'!",

    // Default responses
    "default": "I'm your anime assistant! 🎉 Ask me about recommendations, genres, where to watch, or type 'help' for commands!"
};

function getSmartResponse(userInput) {
    const lowerInput = userInput.toLowerCase();

    // Check for matches in enhanced responses
    for (let key in enhancedChatbotResponses) {
        if (lowerInput.includes(key)) {
            return enhancedChatbotResponses[key];
        }
    }

    // Check for question patterns
    if (lowerInput.includes('?')) {
        if (lowerInput.includes('best') || lowerInput.includes('top')) {
            return enhancedChatbotResponses["best anime"];
        }
        if (lowerInput.includes('how') && lowerInput.includes('episode')) {
            return enhancedChatbotResponses["episode"];
        }
        return "That's a great question! 🤔 Try asking about specific genres like 'action anime' or 'fantasy recommendations'!";
    }

    return enhancedChatbotResponses.default;
}

// Override the generateAIChatResponse function
window.generateAIChatResponse = function(input) {
    return getSmartResponse(input);
};

// ========== PROFILE MANAGEMENT ENHANCEMENTS ==========

function updateProfileStats() {
    if (!currentUser) return;

    // Calculate watch history (simulated)
    const watchCount = localStorage.getItem('watchHistory_' + currentUser.email);
    const watchedAnime = watchCount ? parseInt(watchCount) : Math.floor(Math.random() * 25) + 5;

    // Calculate favorites (simulated)
    const favoritesCount = localStorage.getItem('favorites_' + currentUser.email);
    const favorites = favoritesCount ? parseInt(favoritesCount) : Math.floor(Math.random() * 15) + 3;

    const statsWatched = document.getElementById('statWatched');
    const statsFavorites = document.getElementById('statFavorites');
    const statsList = document.getElementById('statList');

    if (statsWatched) statsWatched.textContent = watchedAnime;
    if (statsFavorites) statsFavorites.textContent = favorites;
    if (statsList) statsList.textContent = Math.floor(watchedAnime / 2) + 2;

    // Save to localStorage
    localStorage.setItem('watchHistory_' + currentUser.email, watchedAnime);
    localStorage.setItem('favorites_' + currentUser.email, favorites);
}

// Enhanced profile view
function showEnhancedProfile() {
    if (currentUser) {
        const usernameEl = document.getElementById('profileUsername');
        const emailEl = document.getElementById('profileEmail');
        const memberSinceEl = document.getElementById('memberSince');

        if (usernameEl) usernameEl.textContent = currentUser.username || 'AnimeFan';
        if (emailEl) emailEl.textContent = currentUser.email || '';
        if (memberSinceEl) memberSinceEl.textContent = currentUser.joined || new Date().toLocaleDateString();

        updateProfileStats();
        showPage('profile');
    } else {
        showToast('Please login to view your profile!', 2000);
        showPage('login');
    }
}

// Edit profile function
function editProfile() {
    if (!currentUser) {
        showToast('Please login first!');
        return;
    }

    const newUsername = prompt('Enter new username:', currentUser.username);
    if (newUsername && newUsername.trim()) {
        currentUser.username = newUsername.trim();
        saveUserToStorage(currentUser);
        updateAuthUI();
        showEnhancedProfile();
        showToast('Profile updated successfully!');
    }
}

// Change password function
function changePassword() {
    if (!currentUser) {
        showToast('Please login first!');
        return;
    }

    const currentPwd = prompt('Enter current password:');
    if (currentPwd) {
        // Simulated password check
        const newPwd = prompt('Enter new password:');
        if (newPwd && newPwd.length >= 4) {
            const confirmPwd = prompt('Confirm new password:');
            if (newPwd === confirmPwd) {
                showToast('Password changed successfully!');
            } else {
                showToast('Passwords do not match!');
            }
        } else {
            showToast('Password must be at least 4 characters!');
        }
    }
}

// Clear history function
function clearHistory() {
    if (!currentUser) return;

    if (confirm('Are you sure you want to clear your watch history?')) {
        localStorage.removeItem('watchHistory_' + currentUser.email);
        updateProfileStats();
        showToast('Watch history cleared!');
    }
}

// ========== ADD TO FAVORITES FUNCTIONALITY ==========

function toggleFavorite(animeId) {
    if (!currentUser) {
        showToast('Please login to save favorites!');
        showPage('login');
        return false;
    }

    const favoritesKey = 'favorites_' + currentUser.email;
    let favorites = JSON.parse(localStorage.getItem(favoritesKey)) || [];

    const index = favorites.indexOf(animeId);
    if (index === -1) {
        favorites.push(animeId);
        showToast('Added to favorites! ❤️');
    } else {
        favorites.splice(index, 1);
        showToast('Removed from favorites 💔');
    }

    localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    updateProfileStats();
    return true;
}

function isFavorite(animeId) {
    if (!currentUser) return false;
    const favoritesKey = 'favorites_' + currentUser.email;
    const favorites = JSON.parse(localStorage.getItem(favoritesKey)) || [];
    return favorites.includes(animeId);
}

// Modified card rendering with favorite button
function renderBrowseCardsWithFavorites(animeArray) {
    if (!cardsContainer) return;
    if (!animeArray.length) {
        cardsContainer.innerHTML = '<div class="no-results"><i class="fas fa-skull"></i> No anime found... try another search</div>';
        return;
    }

    cardsContainer.innerHTML = animeArray.map(function(a) {
        const fav = isFavorite(a.id);
        const favIcon = fav ? 'fas fa-heart' : 'far fa-heart';
        const favColor = fav ? 'style="color:#ff6b8b"' : '';

        return `
            <div class="anime-card" data-id="${a.id}">
                <img class="card-img" src="${a.image}" alt="${escapeHtml(a.title)}"
                     onerror="this.src='https://via.placeholder.com/300x200?text=Anime'">
                <div class="card-content">
                    <div class="card-title">
                        <span>${escapeHtml(a.title)}</span>
                        <span class="rating"><i class="fas fa-star"></i> ${a.rating}</span>
                    </div>
                    <div class="card-synopsis">${escapeHtml(a.synopsis)}</div>
                    <div style="display: flex; gap: 8px;">
                        <button class="watch-btn" data-id="${a.id}" style="flex: 2;"><i class="fas fa-play-circle"></i> Trailer</button>
                        <button class="fav-btn" data-id="${a.id}" ${favColor} style="flex: 1; background: rgba(255,107,139,0.2); border: none; border-radius: 40px; cursor: pointer;">
                            <i class="${favIcon}"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    attachCardListenersWithFavorites();
}

function attachCardListenersWithFavorites() {
    // Card click for details
    document.querySelectorAll('.anime-card').forEach(function(card) {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.watch-btn') && !e.target.closest('.fav-btn')) {
                const id = parseInt(card.dataset.id);
                showDetailsWithAnime(id);
            }
        });
    });

    // Watch trailer buttons
    document.querySelectorAll('.watch-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const anime = animeList.find(function(a) {
                return a.id === parseInt(btn.dataset.id);
            });
            if (anime) {
                showVideoModal(anime.title, 'https://www.youtube.com/embed/' + getYouTubeId(anime.title) + '?autoplay=1');
            }
        });
    });

    // Favorite buttons
    document.querySelectorAll('.fav-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const animeId = parseInt(btn.dataset.id);
            toggleFavorite(animeId);
            // Refresh the browse view to update favorite icon
            renderBrowseCardsWithFavorites(currentFilteredAnimes);
        });
    });
}

// Override the render function to use favorites version
window.renderBrowseCards = renderBrowseCardsWithFavorites;

// ========== CONTINUOUS WATCH PROGRESS (Bonus Feature) ==========

function saveWatchProgress(animeId, progressPercent) {
    if (!currentUser) return;
    const progressKey = 'progress_' + currentUser.email;
    let progress = JSON.parse(localStorage.getItem(progressKey)) || {};
    progress[animeId] = progressPercent;
    localStorage.setItem(progressKey, JSON.stringify(progress));
}

function getWatchProgress(animeId) {
    if (!currentUser) return 0;
    const progressKey = 'progress_' + currentUser.email;
    let progress = JSON.parse(localStorage.getItem(progressKey)) || {};
    return progress[animeId] || 0;
}

// ========== FINAL EVENT HANDLER SETUP ==========

function setupAdditionalEventHandlers() {
    // Edit profile button - open modal
    const editProfileBtn = document.getElementById('editProfileBtn');
    const editProfileModal = document.getElementById('editProfileModal');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            if (currentUser) {
                document.getElementById('profileNameInput').value = currentUser.username || '';
                document.getElementById('avatarUrlInput').value = currentUser.avatarUrl || '';
                if (editProfileModal) editProfileModal.classList.remove('hidden-modal');
            }
        });
    }

    // Close edit profile modal
    const closeEditModal = document.getElementById('closeEditModal');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    if (closeEditModal) {
        closeEditModal.addEventListener('click', function() {
            if (editProfileModal) editProfileModal.classList.add('hidden-modal');
        });
    }
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', function() {
            if (editProfileModal) editProfileModal.classList.add('hidden-modal');
        });
    }

    // Save profile changes
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', function() {
            if (currentUser) {
                const newUsername = document.getElementById('profileNameInput').value.trim();
                const newAvatarUrl = document.getElementById('avatarUrlInput').value.trim();

                if (newUsername) {
                    currentUser.username = newUsername;
                    currentUser.avatarUrl = newAvatarUrl || null;
                    saveUserToStorage(currentUser);
                    updateAuthUI();
                    showProfilePage();
                    if (editProfileModal) editProfileModal.classList.add('hidden-modal');
                    showToast('Profile updated successfully!');
                } else {
                    showToast('Please enter a name!');
                }
            }
        });
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logout();
        });
    }

    // Clear history button
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', clearHistory);
    }

    // AI Quiz reset button (if exists)
    const resetQuizBtn = document.getElementById('resetQuizBtn');
    if (resetQuizBtn) {
        resetQuizBtn.addEventListener('click', function() {
            document.querySelectorAll('.choice-btn, .mood-btn').forEach(function(btn) {
                btn.classList.remove('selected');
            });
            const aiRecsDiv = document.getElementById('aiRecommendations');
            if (aiRecsDiv) aiRecsDiv.classList.add('hidden');
            showToast('Quiz reset! Select new preferences.');
        });
    }
}

// ========== ANIMATED COUNTERS FOR PROFILE ==========

function animateCounter(element, target, duration = 1000) {
    if (!element) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(function() {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ========== SMOOTH SCROLL FOR NAVIGATION ==========

function smoothScrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ========== INITIALIZE EVERYTHING ==========

// Store original functions for reference
window.originalShowProfilePage = showProfilePage;
window.showProfilePage = showEnhancedProfile;

// Override the showProfilePage to use enhanced version
showProfilePage = showEnhancedProfile;

// Export necessary functions to global scope
window.toggleFavorite = toggleFavorite;
window.isFavorite = isFavorite;
window.saveWatchProgress = saveWatchProgress;
window.getWatchProgress = getWatchProgress;
window.editProfile = editProfile;
window.changePassword = changePassword;
window.clearHistory = clearHistory;
window.smoothScrollToElement = smoothScrollToElement;
window.animateCounter = animateCounter;

// Final initialization when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Load user from storage
    loadUserFromStorage();
    updateAuthUI();

    // Initialize all event listeners
    initializeEventListeners();
    setupAdditionalEventHandlers();

    // Show landing page
    showPage('landing');

    // Initialize filtered animes
    currentFilteredAnimes = [...animeList];

    // Start background slider
    startBgTransition();

    // Add welcome message to chatbot if not already there
    setTimeout(function() {
        const chatMessages = document.getElementById('chatbotMessages');
        if (chatMessages && chatMessages.children.length === 0) {
            addChatbotMessage("Hello! I'm your anime assistant! 🎉 Ask me for recommendations or type 'help' to get started!", false);
        }
    }, 1000);

    // Add keyboard shortcut for chat (Ctrl+K)
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            toggleChatbot();
        }
    });

    console.log('🎌 AnimeStream fully loaded! Enjoy your anime journey!');
});

// Handle page unload to save any pending data
window.addEventListener('beforeunload', function() {
    // Save any last-minute data if needed
    if (currentUser) {
        // Additional cleanup or save operations
    }
});

// ========== END OF JAVASCRIPT ==========