const CF_API_BASE = 'https://codeforces.com/api';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const USER_CACHE_PREFIX = 'cf_dash_user_v2_';
const PROBLEMSET_CACHE_KEY = 'cf_dash_problemset_v1';

export const DEFAULT_HANDLE = 'vannegass';

export const COMMON_TAGS = [
  'implementation',
  'math',
  'greedy',
  'dp',
  'data structures',
  'brute force',
  'constructive algorithms',
  'graphs',
  'sortings',
  'binary search',
  'dfs and similar',
  'trees',
  'strings',
  'number theory',
  'combinatorics',
  'two pointers',
  'bitmasks',
  'geometry',
  'dsu',
  'shortest paths',
  'probabilities',
  'divide and conquer',
  'hashing',
  'games',
  'flows',
  'interactive',
  'matrices',
  'ternary search',
];

export const RATING_OPTIONS = Array.from({ length: 28 }, (_, i) => 800 + i * 100);

/**
 * Official Codeforces rank colors adapted for crisp legibility on dark surfaces.
 */
export function getRankStyle(rank) {
  const normalized = (rank || 'unrated').toLowerCase();

  if (normalized.includes('legendary grandmaster')) {
    return { label: 'Legendary Grandmaster', color: '#ff3b3b', bg: 'rgba(255, 59, 59, 0.12)', border: 'rgba(255, 59, 59, 0.3)' };
  }
  if (normalized.includes('international grandmaster')) {
    return { label: 'International Grandmaster', color: '#ff4d4d', bg: 'rgba(255, 77, 77, 0.12)', border: 'rgba(255, 77, 77, 0.3)' };
  }
  if (normalized.includes('grandmaster')) {
    return { label: 'Grandmaster', color: '#ff5c5c', bg: 'rgba(255, 92, 92, 0.12)', border: 'rgba(255, 92, 92, 0.3)' };
  }
  if (normalized.includes('international master')) {
    return { label: 'International Master', color: '#ff9838', bg: 'rgba(255, 152, 56, 0.12)', border: 'rgba(255, 152, 56, 0.3)' };
  }
  if (normalized.includes('master') && !normalized.includes('candidate')) {
    return { label: 'Master', color: '#ffaa44', bg: 'rgba(255, 170, 68, 0.12)', border: 'rgba(255, 170, 68, 0.3)' };
  }
  if (normalized.includes('candidate master')) {
    return { label: 'Candidate Master', color: '#d870ff', bg: 'rgba(216, 112, 255, 0.12)', border: 'rgba(216, 112, 255, 0.3)' };
  }
  if (normalized.includes('expert')) {
    return { label: 'Expert', color: '#60a5fa', bg: 'rgba(96, 165, 250, 0.12)', border: 'rgba(96, 165, 250, 0.3)' };
  }
  if (normalized.includes('specialist')) {
    return { label: 'Specialist', color: '#2dd4bf', bg: 'rgba(45, 212, 191, 0.12)', border: 'rgba(45, 212, 191, 0.3)' };
  }
  if (normalized.includes('pupil')) {
    return { label: 'Pupil', color: '#4ade80', bg: 'rgba(74, 222, 128, 0.12)', border: 'rgba(74, 222, 128, 0.3)' };
  }
  if (normalized.includes('newbie')) {
    return { label: 'Newbie', color: '#93b8ce', bg: 'rgba(147, 184, 206, 0.12)', border: 'rgba(147, 184, 206, 0.3)' };
  }
  return { label: 'Unrated', color: '#557a91', bg: 'rgba(85, 122, 145, 0.12)', border: 'rgba(85, 122, 145, 0.28)' };
}

export function getRatingColor(rating) {
  if (!rating) return '#557a91';
  if (rating < 1200) return '#93b8ce'; // Newbie - cool steel
  if (rating < 1400) return '#4ade80'; // Pupil - green
  if (rating < 1600) return '#2dd4bf'; // Specialist - cyan
  if (rating < 1900) return '#60a5fa'; // Expert - blue
  if (rating < 2100) return '#d870ff'; // Candidate Master - violet
  if (rating < 2400) return '#ffaa44'; // Master - orange
  return '#ff5c5c'; // Grandmaster - red
}

// --- LocalStorage Cache Helpers ---

function readCache(key, ignoreExpiry = false) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.timestamp !== 'number' || !('data' in parsed)) {
      return null;
    }
    const age = Date.now() - parsed.timestamp;
    if (!ignoreExpiry && age > CACHE_TTL_MS) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  const payload = {
    timestamp: Date.now(),
    data,
  };
  try {
    localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // Handle QuotaExceededError gracefully: clear old dashboard keys and retry once
    try {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith(USER_CACHE_PREFIX) && k !== key) {
          localStorage.removeItem(k);
        }
      });
      localStorage.setItem(key, JSON.stringify(payload));
    } catch {
      // Ignore if storage is completely unavailable
    }
  }
  return payload.timestamp;
}

// --- Fetch Helper with Rate-Limit Retry ---

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchCodeforcesEndpoint(endpoint, retries = 2) {
  const url = `${CF_API_BASE}/${endpoint}`;

  for (let attempt = 0; attempt <= retries; attempt++) {
    let response;
    try {
      response = await fetch(url);
    } catch {
      if (attempt < retries) {
        await sleep(800 * (attempt + 1));
        continue;
      }
      throw new CodeforcesError(
        'No se pudo conectar con la API de Codeforces. Verifica tu conexión a internet.',
        'NETWORK_ERROR'
      );
    }

    let json = null;
    try {
      json = await response.json();
    } catch {
      // Non-JSON response (e.g. 502/503 HTML page from Codeforces)
    }

    if (json && json.status === 'OK') {
      return json.result;
    }

    const comment = json?.comment || '';

    // Handle non-existent user immediately (no retries)
    if (comment.toLowerCase().includes('not found')) {
      throw new CodeforcesError(
        `El handle no existe en Codeforces (${comment}).`,
        'NOT_FOUND'
      );
    }

    // Retry on rate limit or temporary server errors
    const isRateLimit =
      response.status === 429 ||
      response.status === 503 ||
      comment.toLowerCase().includes('call limit exceeded');

    if (isRateLimit && attempt < retries) {
      await sleep(1200 * (attempt + 1));
      continue;
    }

    if (isRateLimit) {
      throw new CodeforcesError(
        'Codeforces limitó temporalmente las solicitudes (rate limit). Espera unos segundos e intenta con Sync.',
        'RATE_LIMIT'
      );
    }

    throw new CodeforcesError(
      comment || `La API de Codeforces devolvió un error (HTTP ${response.status}).`,
      'API_ERROR'
    );
  }
}

export class CodeforcesError extends Error {
  constructor(message, code = 'API_ERROR') {
    super(message);
    this.name = 'CodeforcesError';
    this.code = code;
  }
}

// --- Data Processing Helpers ---

function getProblemKey(problem) {
  if (!problem) return '';
  if (problem.contestId && problem.index) {
    return `${problem.contestId}-${problem.index}`;
  }
  return `${problem.problemsetName || 'other'}-${problem.index || ''}-${problem.name || ''}`;
}

function toLocalDateKey(unixSeconds) {
  const d = new Date(unixSeconds * 1000);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(dateKey, deltaDays) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function computeStreak(acDaySet) {
  if (acDaySet.size === 0) {
    return { currentStreak: 0, solvedToday: false, maxStreak: 0 };
  }

  const todayKey = toLocalDateKey(Math.floor(Date.now() / 1000));
  const yesterdayKey = addDays(todayKey, -1);
  const solvedToday = acDaySet.has(todayKey);

  // Current streak: starts from today if solved today, else from yesterday if still active
  let currentStreak = 0;
  let cursor = solvedToday ? todayKey : acDaySet.has(yesterdayKey) ? yesterdayKey : null;

  while (cursor && acDaySet.has(cursor)) {
    currentStreak += 1;
    cursor = addDays(cursor, -1);
  }

  // Max streak across all history
  const sortedDays = Array.from(acDaySet).sort();
  let maxStreak = 0;
  let running = 0;
  let prev = null;

  for (const day of sortedDays) {
    if (prev && addDays(prev, 1) === day) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > maxStreak) maxStreak = running;
    prev = day;
  }

  return { currentStreak, solvedToday, maxStreak };
}

function processSubmissions(submissions) {
  const solvedMap = new Map();
  const acDaySet = new Set();

  for (const sub of submissions) {
    if (sub.verdict !== 'OK') continue;

    if (sub.creationTimeSeconds) {
      acDaySet.add(toLocalDateKey(sub.creationTimeSeconds));
    }

    const key = getProblemKey(sub.problem);
    if (key && !solvedMap.has(key)) {
      solvedMap.set(key, {
        rating: sub.problem?.rating || null,
        tags: Array.isArray(sub.problem?.tags) ? sub.problem.tags : [],
      });
    }
  }

  // Rating distribution (800, 900, 1000, ...) & Tag distribution
  const ratingCounts = new Map();
  const tagCounts = new Map();

  for (const { rating, tags } of solvedMap.values()) {
    if (typeof rating === 'number' && rating >= 800) {
      ratingCounts.set(rating, (ratingCounts.get(rating) || 0) + 1);
    }
    for (const tag of tags) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
  }

  const ratingDistribution = Array.from(ratingCounts.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([rating, count]) => ({
      rating,
      label: String(rating),
      count,
      color: getRatingColor(rating),
    }));

  const tagDistribution = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag, count]) => ({
      tag,
      count,
    }));

  const { currentStreak, solvedToday, maxStreak } = computeStreak(acDaySet);

  return {
    uniqueSolvedCount: solvedMap.size,
    solvedProblemKeys: Array.from(solvedMap.keys()),
    ratingDistribution,
    tagDistribution,
    currentStreak,
    solvedToday,
    maxStreak,
    totalSubmissions: submissions.length,
  };
}

// --- Public API Functions ---

/**
 * Fetches user.info, user.rating, and user.status for a handle,
 * using a 15-minute localStorage cache unless forceRefresh is true.
 */
export async function fetchUserDashboardData(handle, { forceRefresh = false } = {}) {
  const cleanHandle = (handle || '').trim();
  if (!cleanHandle) {
    throw new CodeforcesError('Ingresa un handle válido de Codeforces.', 'INVALID_HANDLE');
  }

  const cacheKey = `${USER_CACHE_PREFIX}${cleanHandle.toLowerCase()}`;

  if (!forceRefresh) {
    const cached = readCache(cacheKey);
    if (cached) {
      return {
        ...cached.data,
        lastUpdated: cached.timestamp,
        fromCache: true,
      };
    }
  }

  // 1. Fetch user.info first so invalid handles fail fast
  const infoResult = await fetchCodeforcesEndpoint(
    `user.info?handles=${encodeURIComponent(cleanHandle)}`
  );
  const rawUser = infoResult?.[0];
  if (!rawUser) {
    throw new CodeforcesError(`No se encontró el usuario "${cleanHandle}".`, 'NOT_FOUND');
  }

  const user = {
    handle: rawUser.handle,
    rating: rawUser.rating ?? null,
    maxRating: rawUser.maxRating ?? null,
    rank: rawUser.rank || 'unrated',
    maxRank: rawUser.maxRank || 'unrated',
    avatar: rawUser.titlePhoto || rawUser.avatar || null,
    contribution: rawUser.contribution ?? 0,
  };

  // Small pause to respect Codeforces rate limits cleanly
  await sleep(250);

  // 2. Fetch user.rating
  const rawRatings = await fetchCodeforcesEndpoint(
    `user.rating?handle=${encodeURIComponent(user.handle)}`
  );

  const ratingHistory = (rawRatings || []).map((entry) => ({
    contestId: entry.contestId,
    contestName: entry.contestName,
    rank: entry.rank,
    oldRating: entry.oldRating,
    newRating: entry.newRating,
    delta: entry.newRating - entry.oldRating,
    timestamp: entry.ratingUpdateTimeSeconds * 1000,
  }));

  await sleep(250);

  // 3. Fetch user.status
  const rawSubmissions = await fetchCodeforcesEndpoint(
    `user.status?handle=${encodeURIComponent(user.handle)}`
  );

  const stats = processSubmissions(rawSubmissions || []);

  const data = {
    user,
    ratingHistory,
    stats,
  };

  const timestamp = writeCache(cacheKey, data);

  return {
    ...data,
    lastUpdated: timestamp,
    fromCache: false,
  };
}

/**
 * Fetches and caches a compact representation of problemset.problems (15-min TTL).
 */
export async function fetchProblemset({ forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cached = readCache(PROBLEMSET_CACHE_KEY);
    if (cached) {
      return cached.data;
    }
  }

  const result = await fetchCodeforcesEndpoint('problemset.problems');
  const rawProblems = result?.problems || [];

  // Compact payload to fit comfortably within localStorage limits
  const compactProblems = rawProblems
    .filter((p) => p.contestId && p.index && typeof p.rating === 'number')
    .map((p) => ({
      id: `${p.contestId}-${p.index}`,
      contestId: p.contestId,
      index: p.index,
      name: p.name,
      rating: p.rating,
      tags: p.tags || [],
    }));

  writeCache(PROBLEMSET_CACHE_KEY, compactProblems);
  return compactProblems;
}

/**
 * Picks a random unsolved problem matching rating bounds and optional tag.
 */
export function pickRandomUnsolvedProblem(problems, solvedKeysSet, { minRating, maxRating, tag }) {
  const minR = Math.min(minRating, maxRating);
  const maxR = Math.max(minRating, maxRating);

  const candidates = problems.filter((p) => {
    if (solvedKeysSet.has(p.id)) return false;
    if (p.rating < minR || p.rating > maxR) return false;
    if (tag && tag !== 'all' && !p.tags.includes(tag)) return false;
    return true;
  });

  if (candidates.length === 0) {
    return { problem: null, matchCount: 0 };
  }

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  return {
    problem: {
      ...chosen,
      url: `https://codeforces.com/problemset/problem/${chosen.contestId}/${chosen.index}`,
    },
    matchCount: candidates.length,
  };
}

export function formatRelativeTime(timestamp) {
  if (!timestamp) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return 'hace un momento';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `hace ${diffMin} min`;
  const diffHr = Math.floor(diffMin / 60);
  return `hace ${diffHr} h`;
}
