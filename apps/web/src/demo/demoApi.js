// Demo-mode API: same interface the components use against the real backend,
// answered entirely in-browser from the bundled seed catalog + open films.
// Watchlist / progress persist in localStorage. No network calls to any
// catalog or streaming service are made in demo mode.
import seed from './seed.json';
import { OPEN_FILMS } from './openFilms';

const seedTitles = new Set(seed.map(item => item.title.toLowerCase()));
export const DEMO_CATALOG = [
  ...OPEN_FILMS,
  ...seed.filter(item => !OPEN_FILMS.some(film => film.title.toLowerCase() === item.title.toLowerCase())),
];
void seedTitles;

const readList = key => {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : []; } catch { return []; }
};
const writeList = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } };

const byRating = (a, b) => Number(b.rating || 0) - Number(a.rating || 0);

class DemoApiService {
  constructor() {
    this.user = null;
    this.csrf = null;
    this.country = localStorage.getItem('mp_country') || 'US';
  }

  async loadSession() {
    this.user = { id: 'demo-user', email: 'demo@celluloid.cafe', display_name: 'Demo Guest', role: 'user' };
    return this.user;
  }

  async authenticate(mode, email, password, displayName) {
    this.user = { id: 'demo-user', email, display_name: displayName || email.split('@')[0], role: 'user' };
    return this.user;
  }

  async signOut() {
    this.user = null;
    writeList('mp_watchlist', []);
    writeList('mp_continue_watching', []);
  }

  setCountry(countryCode) {
    this.country = countryCode;
    try { localStorage.setItem('mp_country', countryCode); } catch { /* ignore */ }
  }

  getCountry() { return this.country; }

  // --- CATALOG DISCOVERY (seeded snapshot) ---
  async getAllContent() { return DEMO_CATALOG; }

  async getTrending() {
    return DEMO_CATALOG.filter(item => item.type === 'movie').sort(byRating).slice(0, 10);
  }

  async getNewReleases() {
    return DEMO_CATALOG.filter(item => item.type === 'movie')
      .sort((a, b) => Number(b.year || 0) - Number(a.year || 0)).slice(0, 10);
  }

  async getPopularSeries() {
    return DEMO_CATALOG.filter(item => item.type === 'series').sort(byRating).slice(0, 10);
  }

  async getEnrichedMetadata() { return null; }

  // --- SEARCH & FILTER ---
  async searchPage(query = '', filters = {}, page = 1) {
    const q = String(query || '').trim().toLowerCase();
    let list = DEMO_CATALOG.filter(item => {
      if (q && !item.title.toLowerCase().includes(q)) return false;
      if (filters.type && filters.type !== 'all' && item.type !== filters.type) return false;
      if (filters.genre && filters.genre !== 'all' && !item.genres?.includes(filters.genre)) return false;
      if (filters.language && filters.language !== 'all' && item.language
        && item.language.toLowerCase() !== String(filters.language).toLowerCase()) return false;
      if (filters.platform && filters.platform !== 'all') {
        if (filters.platform === 'open') { if (!item.open_film) return false; }
        else return false; // no verified platform availability in the demo snapshot
      }
      if (filters.minRating && Number(item.rating || 0) < Number(filters.minRating)) return false;
      if (filters.minYear && Number(item.year || 0) < Number(filters.minYear)) return false;
      if (filters.maxYear && Number(item.year || 0) > Number(filters.maxYear)) return false;
      return true;
    });
    const sort = filters.sortBy;
    if (sort === 'rating') list = [...list].sort(byRating);
    else if (sort === 'year-desc' || sort === 'newest') list = [...list].sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
    else if (sort === 'year-asc' || sort === 'oldest') list = [...list].sort((a, b) => Number(a.year || 0) - Number(b.year || 0));
    else if (sort === 'title') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    const limit = 50;
    const start = (page - 1) * limit;
    return {
      items: list.slice(start, start + limit),
      total: list.length,
      page,
      has_more: start + limit < list.length,
    };
  }

  async search(query = '', filters = {}) { return (await this.searchPage(query, filters)).items; }

  // --- WATCHLIST (localStorage) ---
  getWatchlist() { return readList('mp_watchlist'); }

  toggleWatchlist(contentId) {
    let list = this.getWatchlist();
    list = list.includes(contentId) ? list.filter(id => id !== contentId) : [...list, contentId];
    writeList('mp_watchlist', list);
    return list;
  }

  // --- CONTINUE WATCHING (localStorage) ---
  getContinueWatching() { return readList('mp_continue_watching'); }

  updateProgress(contentId, fields) {
    const { title, type, episode_title, episode_id, progress_seconds, duration_seconds, poster_url, backdrop_url } = fields;
    const percentage = duration_seconds > 0 ? Math.round((progress_seconds / duration_seconds) * 100) : 0;
    let list = this.getContinueWatching();
    const entry = {
      id: `cw_${contentId}_${Date.now()}`,
      content_id: contentId,
      episode_id: episode_id || null,
      title, type,
      episode_title: episode_title || null,
      progress_seconds, duration_seconds, percentage,
      poster_url, backdrop_url,
      last_watched: 'Just now',
    };
    const idx = list.findIndex(item => item.content_id === contentId && (item.episode_id || null) === (episode_id || null));
    if (idx >= 0) list[idx] = entry; else list.unshift(entry);
    list = list.slice(0, 10);
    writeList('mp_continue_watching', list);
    return list;
  }

  removeFromContinueWatching(id) {
    const list = this.getContinueWatching().filter(item => item.id !== id && item.content_id !== id);
    writeList('mp_continue_watching', list);
    return list;
  }

  clearHistory() { writeList('mp_continue_watching', []); }

  // --- LIBRARY BACKUP (local JSON, same shape the UI expects) ---
  async exportLibraryBackup(userData) {
    return { version: 1, exported_at: new Date().toISOString(), data: userData };
  }

  async importLibraryBackup(backupJson) {
    if (!backupJson || typeof backupJson !== 'object') throw new Error('Invalid backup format');
    const data = backupJson.data && typeof backupJson.data === 'object' ? backupJson.data : backupJson;
    const watchlist = Array.isArray(data.watchlist) ? data.watchlist : [];
    const continueWatching = Array.isArray(data.continueWatching) ? data.continueWatching : [];
    return {
      success: true,
      data: { watchlist, continueWatching, providerOrder: Array.isArray(data.providerOrder) ? data.providerOrder : [] },
      restoredItems: { watchlistCount: watchlist.length, historyCount: continueWatching.length },
    };
  }

  async createPlaybackSession() {
    return { demo: true, note: 'Demo playback uses open-film sources only.' };
  }

  async getSystemStatus() { return { demo: true, status: 'demo' }; }
  async triggerSync() { return { demo: true, status: 'skipped in demo mode' }; }
}

export const api = new DemoApiService();
export const API_BASE = '';
