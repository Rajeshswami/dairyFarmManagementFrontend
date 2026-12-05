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

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [backendError, setBackendError] = useState('');

  const loadUser = async () => {
    setLoading(true);
    setBackendError('');

    try {
      const currentUser = await getMeApi();

      setUser(currentUser);
    } catch (error) {
      setUser(null);

      if (!error.response) {
        setBackendError(
          error.message ||
            'Cannot reach the server. The backend may be waking up — try again.',
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const login = async (email, password) => {
    const result = await loginApi(
      email,
      password
    );

    setUser(result.user);
    setBackendError('');

    return result.user;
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
        backendError,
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
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return context;
}
