import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 45000,
});

function isApiJson(data) {
  return data !== null && typeof data === 'object';
}

api.interceptors.request.use(
  (config) => {
    const method = config.method?.toUpperCase();

    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      const match = document.cookie.match(/(?:^|;\s*)csrf_token=([^;]+)/);

      if (match) {
        config.headers['X-CSRF-Token'] = decodeURIComponent(match[1]);
      }
    }

    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => {
    const contentType = String(response.headers?.['content-type'] || '');
    const looksHtml =
      contentType.includes('text/html') ||
      (typeof response.data === 'string' &&
        /^\s*<!doctype html/i.test(response.data));

    if (looksHtml || !isApiJson(response.data)) {
      return Promise.reject(
        Object.assign(new Error('API is not reachable from this site'), {
          code: 'API_PROXY_MISSING',
          response,
        }),
      );
    }

    return response;
  },
  (error) => Promise.reject(error),
);

export default api;
