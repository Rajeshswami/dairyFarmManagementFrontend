import api from './axios';

function unwrapUser(payload) {
  if (!payload || typeof payload !== 'object') {
    return null;
  }

  if (payload.user && typeof payload.user === 'object') {
    return payload.user;
  }

  if (payload.data?.user && typeof payload.data.user === 'object') {
    return payload.data.user;
  }

  if (payload.id || payload._id || payload.email || payload.role) {
    return payload;
  }

  return null;
}

export const loginApi = async (email, password) => {
  const response = await api.post('/auth/login', {
    email,
    password,
  });

  const user = unwrapUser(response.data);

  if (!user) {
    const message =
      response.data?.message ||
      'Login response did not include a user';
    throw Object.assign(new Error(message), {
      response,
    });
  }

  return { user, raw: response.data };
};

export const getMeApi = async () => {
  const response = await api.get('/auth/me');
  const user = unwrapUser(response.data);

  if (!user) {
    throw Object.assign(new Error('Not authenticated'), {
      response,
    });
  }

  return user;
};

export const logoutApi = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};
