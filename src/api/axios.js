import axios from 'axios';

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    'http://localhost:5000/api',

  headers: {
    'Content-Type': 'application/json',
  },

  // Required for access_token cookie
  withCredentials: true,

  // Render free-tier cold starts can take a while
  timeout: 45000,
});

api.interceptors.request.use(
  (config) => {
    const method = config.method?.toUpperCase();

    if (
      ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)
    ) {
      const match = document.cookie.match(
        /(?:^|;\s*)csrf_token=([^;]+)/
      );

      if (match) {
        config.headers['X-CSRF-Token'] =
          decodeURIComponent(match[1]);
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      if (error.code === 'ECONNABORTED') {
        error.message =
          'Server took too long to respond. The backend may be waking up — try again in a moment.';
      } else if (
        error.message === 'Network Error' ||
        error.code === 'ERR_NETWORK'
      ) {
        error.message =
          'Cannot reach the server. Check your connection or try again in a moment.';
      }
    }

    return Promise.reject(error);
  }
);

export default api;
