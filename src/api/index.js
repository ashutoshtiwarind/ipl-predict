/**
 * API Layer — all backend calls centralised here.
 * Now includes Authentication (SignUp/Login) and Auth Headers.
 */

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

// Helper to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem("ipl_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// ─── Authentication ─────────────────────────────────────────────────────────

/**
 * Sign Up a new user
 * @param {object} userData { firstName, name, email, password }
 */
export async function signup(userData) {
  try {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    if (data.success && data.token) {
      localStorage.setItem("ipl_token", data.token);
      localStorage.setItem("ipl_user", JSON.stringify(data));
    }
    return data;
  } catch (error) {
    return { success: false, message: error.message };
  }
}

/**
 * Log In an existing user
 * @param {object} credentials { email, password }
 */
export async function login(credentials) {
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const data = await res.json();
    if (data.success && data.token) {
      localStorage.setItem("ipl_token", data.token);
      localStorage.setItem("ipl_user", JSON.stringify(data));
    }
    return data;
  } catch (error) {
    return { success: false, message: error.message };
  }
}

/**
 * Log Out the current user
 */
export function logout() {
  localStorage.removeItem("ipl_token");
  localStorage.removeItem("ipl_user");
  window.location.reload();
}

// ─── Match & Vote API ───────────────────────────────────────────────────────

/**
 * Submit a vote (requires Auth)
 */
export async function submitVote(matchId, selectedTeam) {
  try {
    const res = await fetch(`${BASE_URL}/votes`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ matchId, team: selectedTeam }),
    });
    return await res.json();
  } catch (error) {
    return { success: false, message: error.message };
  }
}

/**
 * Fetch live vote stats for a match.
 */
export async function fetchVoteStats(matchId) {
  try {
    const res = await fetch(`${BASE_URL}/votes/${matchId}`);
    return await res.json();
  } catch (error) {
    return { success: false, message: error.message };
  }
}

/**
 * Fetch all matches.
 */
export async function fetchMatches() {
  try {
    const res = await fetch(`${BASE_URL}/matches`);
    return await res.json();
  } catch (error) {
    return { success: false, matches: [] };
  }
}

/**
 * Fetch AI prediction for a match.
 */
export async function fetchAIPrediction(matchId) {
  try {
    const res = await fetch(`${BASE_URL}/predictions/${matchId}`);
    return await res.json();
  } catch (error) {
    return { success: false, message: error.message };
  }
}

/**
 * Fetch top users for the leaderboard.
 */
export async function fetchLeaderboard() {
  try {
    const res = await fetch(`${BASE_URL}/users/leaderboard`);
    return await res.json();
  } catch (error) {
    return { success: false, leaderboard: [] };
  }
}
