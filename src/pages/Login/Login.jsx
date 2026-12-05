import { useState } from 'react';

import { Alert, Button, Form } from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';

import BrandMark from '../../components/BrandMark';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(identifier, password);
      navigate('/', { replace: true });
    } catch (err) {
      if (err.code === 'API_PROXY_MISSING' || err.code === 'ECONNABORTED') {
        setError(
          'Server is not connected. Ask admin to set the API URL on Netlify and redeploy.',
        );
      } else {
        const message = err.response?.data?.message;
        setError(
          Array.isArray(message)
            ? message.join(', ')
            : message || err.message || 'Login failed',
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page login-page--branded">
      <section className="login-brand-panel" aria-label="मेरी डेयरी">
        <div className="login-brand-glow" aria-hidden="true" />
        <div className="login-brand-content">
          <BrandMark className="login-mark" />
          <p className="login-brand-kicker">Farm operations</p>
          <h1 className="login-brand-title">मेरी डेयरी</h1>
          <p className="login-brand-copy">
            दूध उत्पादन, डिलीवरी, ग्राहक, बिल और भुगतान — सब एक साफ़ जगह पर।
          </p>
          <ul className="login-brand-points">
            <li>Daily milk & delivery records</li>
            <li>Clear monthly billing</li>
            <li>Voice-ready farm workflows</li>
          </ul>
        </div>
      </section>

      <section className="login-form-panel">
        <div className="login-form-shell">
          <div className="login-form-heading">
            <BrandMark className="login-form-mark" />
            <h2>Welcome back</h2>
            <p>Sign in to continue managing your dairy.</p>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form className="login-form" onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="login-identifier">
              <Form.Label>Email or mobile</Form.Label>
              <Form.Control
                type="text"
                inputMode="email"
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                placeholder="admin@dairy.com or 10-digit mobile"
                autoComplete="username"
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="login-password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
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
              {loading ? 'Signing in…' : 'Sign In'}
            </Button>
          </Form>
        </div>
      </section>
    </div>
  );
}
