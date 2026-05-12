// =============================================
// API INTEGRATION WITH FLASK BACKEND
// =============================================

const API_BASE_URL = 'http://localhost:5000/api';

// =============================================
// 1. AI RECOMMENDATIONS & PICKS
// =============================================

/**
 * Get AI-powered anime recommendations
 * @param {number} limit - Number of recommendations (default 10)
 * @returns {Promise} - Array of recommended animes
 */
async function getAIPicks(limit = 10) {
    try {
        const response = await fetch(`${API_BASE_URL}/animes/ai-picks?limit=${limit}`);
        const data = await response.json();
        return data.animes || [];
    } catch (error) {
        console.error('Error fetching AI picks:', error);
        return [];
    }
}

/**
 * Get top-rated animes
 * @param {number} limit - Number of results (default 6)
 * @returns {Promise} - Array of top-rated animes
 */
async function getTopRated(limit = 6) {
    try {
        const response = await fetch(`${API_BASE_URL}/animes/top-rated?limit=${limit}`);
        const data = await response.json();
        return data.animes || [];
    } catch (error) {
        console.error('Error fetching top-rated:', error);
        return [];
    }
}

/**
 * Get trending animes
 * @returns {Promise} - Array of trending animes
 */
async function getTrending() {
    try {
        const response = await fetch(`${API_BASE_URL}/animes/trending`);
        const data = await response.json();
        return data.animes || [];
    } catch (error) {
        console.error('Error fetching trending:', error);
        return [];
    }
}

// =============================================
// 2. SEARCH & FILTER
// =============================================

/**
 * Search animes by query
 * @param {string} query - Search term
 * @returns {Promise} - Array of matching animes
 */
async function searchAnimes(query) {
    if (!query || query.length < 2) {
        console.warn('Search query must be at least 2 characters');
        return [];
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/animes/search?q=${encodeURIComponent(query)}`
        );
        const data = await response.json();
        return data.animes || [];
    } catch (error) {
        console.error('Search error:', error);
        return [];
    }
}

/**
 * Filter animes by multiple criteria
 * @param {Object} filters - Filter object {genre, min_rating, max_rating, search}
 * @returns {Promise} - Array of filtered animes
 */
async function filterAnimes(filters = {}) {
    try {
        const params = new URLSearchParams();

        if (filters.genre) params.append('genre', filters.genre);
        if (filters.min_rating) params.append('min_rating', filters.min_rating);
        if (filters.max_rating) params.append('max_rating', filters.max_rating);
        if (filters.search) params.append('search', filters.search);

        const response = await fetch(`${API_BASE_URL}/animes/filter?${params}`);
        const data = await response.json();
        return data.animes || [];
    } catch (error) {
        console.error('Filter error:', error);
        return [];
    }
}

/**
 * Get animes by specific genre
 * @param {string} genre - Genre name
 * @returns {Promise} - Array of animes in that genre
 */
async function getByGenre(genre) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/animes/by-genre?genre=${encodeURIComponent(genre)}`
        );
        const data = await response.json();
        return data.animes || [];
    } catch (error) {
        console.error('Error fetching by genre:', error);
        return [];
    }
}

// =============================================
// 3. DATA & STATISTICS
// =============================================

/**
 * Get all animes
 * @returns {Promise} - Array of all animes
 */
async function getAllAnimes() {
    try {
        const response = await fetch(`${API_BASE_URL}/animes`);
        const data = await response.json();
        return data.animes || [];
    } catch (error) {
        console.error('Error fetching all animes:', error);
        return [];
    }
}

/**
 * Get specific anime details
 * @param {number} animeId - Anime ID
 * @returns {Promise} - Anime object
 */
async function getAnimeDetails(animeId) {
    try {
        const response = await fetch(`${API_BASE_URL}/animes/${animeId}`);
        const data = await response.json();
        return data.anime || null;
    } catch (error) {
        console.error('Error fetching anime details:', error);
        return null;
    }
}

/**
 * Get database statistics
 * @returns {Promise} - Stats object {total_animes, average_rating, genres}
 */
async function getStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/animes/stats`);
        const data = await response.json();
        return {
            totalAnimes: data.total_animes,
            avgRating: data.average_rating,
            genres: data.genres
        };
    } catch (error) {
        console.error('Error fetching stats:', error);
        return null;
    }
}

// =============================================
// 4. UI RENDERING HELPERS
// =============================================

/**
 * Create anime card HTML
 * @param {Object} anime - Anime object
 * @returns {string} - HTML string
 */
function createAnimeCard(anime) {
    const rating = parseFloat(anime.rating || 0).toFixed(1);
    const starRating = '⭐'.repeat(Math.min(5, Math.floor(rating)));

    return `
        <div class="anime-card" data-anime-id="${anime.id}">
            <div class="anime-image">
                <img src="${anime.image}" alt="${anime.title}">
                <div class="anime-overlay">
                    <span class="anime-rating">${rating} ${starRating}</span>
                    <div class="anime-actions">
                        <button class="anime-btn watch-btn" onclick="watchAnime(${anime.id})">
                            <i class="fas fa-play"></i> Watch
                        </button>
                        <button class="anime-btn info-btn" onclick="showAnimeInfo(${anime.id})">
                            <i class="fas fa-info-circle"></i> Info
                        </button>
                    </div>
                </div>
            </div>
            <div class="anime-info">
                <h3 class="anime-title">${anime.title}</h3>
                <p class="anime-genre">${anime.genre}</p>
                <p class="anime-synopsis">${anime.synopsis.substring(0, 80)}...</p>
            </div>
        </div>
    `;
}

/**
 * Render animes to a container
 * @param {Array} animes - Array of anime objects
 * @param {string} containerId - Container element ID
 */
function renderAnimes(animes, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (animes.length === 0) {
        container.innerHTML = '<p class="no-results">No animes found</p>';
        return;
    }

    container.innerHTML = animes.map(anime => createAnimeCard(anime)).join('');
}

/**
 * Show anime info modal
 * @param {number} animeId - Anime ID
 */
async function showAnimeInfo(animeId) {
    const anime = await getAnimeDetails(animeId);
    if (!anime) return;

    const modal = `
        <div class="modal-overlay" id="animeModal" onclick="closeModal('animeModal')">
            <div class="modal-content" onclick="event.stopPropagation()">
                <button class="modal-close" onclick="closeModal('animeModal')">&times;</button>
                <div class="modal-body">
                    <img src="${anime.image}" alt="${anime.title}" class="modal-image">
                    <div class="modal-info">
                        <h2>${anime.title}</h2>
                        <p><strong>Genre:</strong> ${anime.genre}</p>
                        <p><strong>Rating:</strong> ${anime.rating} ⭐</p>
                        <p><strong>Synopsis:</strong></p>
                        <p>${anime.synopsis}</p>
                        ${anime.videoUrl ? `<button class="btn btn-primary" onclick="watchAnime(${anime.id})">Watch Now</button>` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modal);
}

/**
 * Close modal
 * @param {string} modalId - Modal element ID
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.remove();
}

/**
 * Watch anime (placeholder)
 * @param {number} animeId - Anime ID
 */
async function watchAnime(animeId) {
    const anime = await getAnimeDetails(animeId);
    if (anime && anime.videoUrl) {
        window.open(anime.videoUrl, '_blank');
    } else {
        alert('Video not available for this anime');
    }
}

// =============================================
// 5. FILTER UI HELPERS
// =============================================

/**
 * Setup filter controls
 * @param {string} containerId - Container for filter controls
 */
function setupFilterControls(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
        <div class="filter-controls">
            <div class="filter-group">
                <input type="text" id="searchInput" placeholder="Search animes..." class="filter-input">
                <button onclick="handleSearch()" class="filter-btn">Search</button>
            </div>

            <div class="filter-group">
                <label>Genre:</label>
                <select id="genreFilter" onchange="handleGenreFilter()" class="filter-input">
                    <option value="">All Genres</option>
                </select>
            </div>

            <div class="filter-group">
                <label>Rating Range:</label>
                <div class="rating-range">
                    <input type="range" id="minRating" min="0" max="10" value="0" class="filter-input">
                    <span id="ratingValue">0 - 10</span>
                    <input type="range" id="maxRating" min="0" max="10" value="10" class="filter-input">
                </div>
            </div>

            <button onclick="handleAdvancedFilter()" class="filter-btn btn-primary">Apply Filters</button>
            <button onclick="resetFilters()" class="filter-btn">Reset</button>
        </div>
    `;

    loadGenreOptions();
}

/**
 * Load genre options into filter
 */
async function loadGenreOptions() {
    const stats = await getStats();
    if (!stats || !stats.genres) return;

    const genreSelect = document.getElementById('genreFilter');
    if (!genreSelect) return;

    stats.genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        genreSelect.appendChild(option);
    });
}

/**
 * Handle search
 */
async function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const query = searchInput.value.trim();
    if (!query) return;

    const results = await searchAnimes(query);
    renderAnimes(results, 'animeContainer');
}

/**
 * Handle genre filter
 */
async function handleGenreFilter() {
    const genreSelect = document.getElementById('genreFilter');
    if (!genreSelect) return;

    const genre = genreSelect.value;
    if (!genre) {
        const animes = await getAllAnimes();
        renderAnimes(animes, 'animeContainer');
        return;
    }

    const results = await getByGenre(genre);
    renderAnimes(results, 'animeContainer');
}

/**
 * Handle advanced filtering
 */
async function handleAdvancedFilter() {
    const minRating = parseFloat(document.getElementById('minRating')?.value || 0);
    const maxRating = parseFloat(document.getElementById('maxRating')?.value || 10);
    const searchTerm = document.getElementById('searchInput')?.value || '';
    const genre = document.getElementById('genreFilter')?.value || '';

    const filters = {};
    if (genre) filters.genre = genre;
    if (minRating > 0) filters.min_rating = minRating;
    if (maxRating < 10) filters.max_rating = maxRating;
    if (searchTerm) filters.search = searchTerm;

    const results = await filterAnimes(filters);
    renderAnimes(results, 'animeContainer');
}

/**
 * Reset all filters
 */
async function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('genreFilter').value = '';
    document.getElementById('minRating').value = 0;
    document.getElementById('maxRating').value = 10;
    
    const animes = await getAllAnimes();
    renderAnimes(animes, 'animeContainer');
}

// =============================================
// 6. INITIALIZATION
// =============================================

/**
 * Initialize all API features
 */
async function initializeAPI() {
    console.log('🚀 Initializing AI Anime API Integration...');
    
    // Example: Load AI picks
    const aiPicks = await getAIPicks(8);
    if (aiPicks.length > 0) {
        console.log('✅ AI Picks loaded:', aiPicks.length);
    }

    // Example: Load stats
    const stats = await getStats();
    if (stats) {
        console.log(`✅ Database: ${stats.totalAnimes} animes, Avg Rating: ${stats.avgRating}`);
        console.log(`✅ Genres: ${stats.genres.join(', ')}`);
    }
}

// Auto-initialize on page load
document.addEventListener('DOMContentLoaded', initializeAPI);