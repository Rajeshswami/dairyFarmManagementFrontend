import { useState } from 'react';

import {
  Alert,
  Button,
  Form,
} from 'react-bootstrap';

import {
  Navigate,
  useNavigate,
} from 'react-router-dom';

import BrandMark from '../../components/BrandMark';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const {
    login,
    isAuthenticated,
    backendError,
    refreshUser,
  } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setLoading(true);

    try {
      await login(
        email,
        password
      );

      navigate('/', {
        replace: true,
      });
    } catch (error) {
      const message =
        error.response?.data?.message;

      setError(
        Array.isArray(message)
          ? message.join(', ')
          : message ||
              error.message ||
              'Login failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-brand-panel">
        <div className="login-brand-content">
          <div className="login-mark">
            <BrandMark />
          </div>

          <h1 className="brand-display">अपनी डेयरी</h1>
          <p>
            Milk production, deliveries, customers, bills
            and payments — one calm place to run the farm.
          </p>
        </div>

        <div className="login-brand-footer">
          <span className="login-chip">Production</span>
          <span className="login-chip">Delivery</span>
          <span className="login-chip">Billing</span>
        </div>
      </section>

      <section className="login-form-panel">
        <div className="login-form-shell">
          <h2>Welcome back</h2>
          <p className="login-subtitle">
            Sign in to continue to your dairy dashboard.
          </p>

          {(error || backendError) && (
            <Alert variant="danger">
              {error || backendError}
              {backendError && !error && (
                <div className="mt-2">
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={refreshUser}
                  >
                    Retry connection
                  </Button>
                </div>
              )}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="you@farm.com"
                autoComplete="email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Enter password"
                autoComplete="current-password"
                required
              />
            </Form.Group>

            <Button
              type="submit"
              className="w-100 login-submit"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </Form>
        </div>
      </section>
    </div>
  );
}
