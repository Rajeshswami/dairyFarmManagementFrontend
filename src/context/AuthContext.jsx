import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  getMeApi,
  loginApi,
  logoutApi,
} from '../api/auth.api';

const AuthContext = createContext(null);

function isUserPayload(value) {
  return (
    value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    (value.id || value._id || value.email || value.mobile || value.role)
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    try {
      const currentUser = await getMeApi();

      if (!isUserPayload(currentUser)) {
        setUser(null);
        return;
      }

      setUser(currentUser);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const login = async (identifier, password) => {
    const result = await loginApi(identifier, password);
    const nextUser = result?.user;

    if (!isUserPayload(nextUser)) {
      throw new Error('Login succeeded but user payload was invalid');
    }

    setUser(nextUser);
    return nextUser;
  };

  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        logout,
        refreshUser: loadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
