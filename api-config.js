// API Configuration for Antariksh-Vision Frontend
// This file contains all API endpoints and integration utilities

const API_BASE = process.env.API_BASE_URL || 'http://localhost:5000/api';

// Store JWT token
let authToken = localStorage.getItem('authToken');

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER: `${API_BASE}/auth/register`,
    LOGIN: `${API_BASE}/auth/login`,
    PROFILE: `${API_BASE}/auth/profile`
  },

  // Images
  IMAGES: {
    GET_ALL: `${API_BASE}/images`,
    SEARCH: `${API_BASE}/images/search`,
    GET_BY_ID: (id) => `${API_BASE}/images/${id}`,
    GET_SENSORS: `${API_BASE}/images/sensors`,
    GET_LAND_COVERS: `${API_BASE}/images/land-covers`,
    GET_STATISTICS: `${API_BASE}/images/statistics`
  },

  // Search
  SEARCH: {
    CREATE: `${API_BASE}/search`,
    GET_HISTORY: `${API_BASE}/search/history`,
    GET_HISTORY_LIST: `${API_BASE}/search/history/list`,
    ADD_FAVORITE: `${API_BASE}/search/favorites`,
    REMOVE_FAVORITE: (id) => `${API_BASE}/search/favorites/${id}`,
    GET_FAVORITES: `${API_BASE}/search/favorites`,
    CHECK_FAVORITE: (id) => `${API_BASE}/search/favorites/${id}/check`
  },

  // Analytics
  ANALYTICS: {
    GET_METRICS: `${API_BASE}/analytics/metrics`,
    GET_PERIOD: `${API_BASE}/analytics/period`,
    GET_SEARCH_METRICS: `${API_BASE}/analytics/search`,
    GET_IMAGE_METRICS: `${API_BASE}/analytics/images`,
    GET_PERFORMANCE_METRICS: `${API_BASE}/analytics/performance`,
    GET_USER_METRICS: `${API_BASE}/analytics/user`
  },

  // Users
  USERS: {
    GET_PROFILE: `${API_BASE}/users/profile`
  }
};

// Helper function to make authenticated requests
export const fetchWithAuth = async (url, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const response = await fetch(url, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
};

// Auth functions
export const auth = {
  register: async (email, username, password) => {
    const data = await fetchWithAuth(API_ENDPOINTS.AUTH.REGISTER, {
      method: 'POST',
      body: JSON.stringify({ email, username, password })
    });
    if (data.token) {
      authToken = data.token;
      localStorage.setItem('authToken', data.token);
    }
    return data;
  },

  login: async (email, password) => {
    const data = await fetchWithAuth(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (data.token) {
      authToken = data.token;
      localStorage.setItem('authToken', data.token);
    }
    return data;
  },

  logout: () => {
    authToken = null;
    localStorage.removeItem('authToken');
  },

  getProfile: async () => {
    return fetchWithAuth(API_ENDPOINTS.AUTH.PROFILE, {
      method: 'GET'
    });
  },

  isAuthenticated: () => !!authToken
};

// Image functions
export const images = {
  getAll: async (page = 1, limit = 12) => {
    return fetchWithAuth(`${API_ENDPOINTS.IMAGES.GET_ALL}?page=${page}&limit=${limit}`, {
      method: 'GET'
    });
  },

  search: async (filters) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    return fetchWithAuth(`${API_ENDPOINTS.IMAGES.SEARCH}?${params}`, {
      method: 'GET'
    });
  },

  getById: async (id) => {
    return fetchWithAuth(API_ENDPOINTS.IMAGES.GET_BY_ID(id), {
      method: 'GET'
    });
  },

  getSensors: async () => {
    return fetchWithAuth(API_ENDPOINTS.IMAGES.GET_SENSORS, {
      method: 'GET'
    });
  },

  getLandCovers: async () => {
    return fetchWithAuth(API_ENDPOINTS.IMAGES.GET_LAND_COVERS, {
      method: 'GET'
    });
  },

  getStatistics: async () => {
    return fetchWithAuth(API_ENDPOINTS.IMAGES.GET_STATISTICS, {
      method: 'GET'
    });
  }
};

// Search functions
export const search = {
  create: async (query, filters = null) => {
    return fetchWithAuth(API_ENDPOINTS.SEARCH.CREATE, {
      method: 'POST',
      body: JSON.stringify({ query, filters })
    });
  },

  getHistory: async (limit = 10) => {
    return fetchWithAuth(`${API_ENDPOINTS.SEARCH.GET_HISTORY}?limit=${limit}`, {
      method: 'GET'
    });
  },

  getHistoryList: async (limit = 10) => {
    return fetchWithAuth(`${API_ENDPOINTS.SEARCH.GET_HISTORY_LIST}?limit=${limit}`, {
      method: 'GET'
    });
  },

  addFavorite: async (imageId) => {
    return fetchWithAuth(API_ENDPOINTS.SEARCH.ADD_FAVORITE, {
      method: 'POST',
      body: JSON.stringify({ imageId })
    });
  },

  removeFavorite: async (imageId) => {
    return fetchWithAuth(API_ENDPOINTS.SEARCH.REMOVE_FAVORITE(imageId), {
      method: 'DELETE'
    });
  },

  getFavorites: async (page = 1, limit = 12) => {
    return fetchWithAuth(`${API_ENDPOINTS.SEARCH.GET_FAVORITES}?page=${page}&limit=${limit}`, {
      method: 'GET'
    });
  },

  checkFavorite: async (imageId) => {
    return fetchWithAuth(API_ENDPOINTS.SEARCH.CHECK_FAVORITE(imageId), {
      method: 'GET'
    });
  }
};

// Analytics functions
export const analytics = {
  getMetrics: async () => {
    return fetchWithAuth(API_ENDPOINTS.ANALYTICS.GET_METRICS, {
      method: 'GET'
    });
  },

  getPeriod: async (period = 'daily', days = 30) => {
    return fetchWithAuth(`${API_ENDPOINTS.ANALYTICS.GET_PERIOD}?period=${period}&days=${days}`, {
      method: 'GET'
    });
  },

  getSearchMetrics: async () => {
    return fetchWithAuth(API_ENDPOINTS.ANALYTICS.GET_SEARCH_METRICS, {
      method: 'GET'
    });
  },

  getImageMetrics: async () => {
    return fetchWithAuth(API_ENDPOINTS.ANALYTICS.GET_IMAGE_METRICS, {
      method: 'GET'
    });
  },

  getPerformanceMetrics: async () => {
    return fetchWithAuth(API_ENDPOINTS.ANALYTICS.GET_PERFORMANCE_METRICS, {
      method: 'GET'
    });
  },

  getUserMetrics: async () => {
    return fetchWithAuth(API_ENDPOINTS.ANALYTICS.GET_USER_METRICS, {
      method: 'GET'
    });
  }
};

// Users functions
export const users = {
  getProfile: async () => {
    return fetchWithAuth(API_ENDPOINTS.USERS.GET_PROFILE, {
      method: 'GET'
    });
  }
};
