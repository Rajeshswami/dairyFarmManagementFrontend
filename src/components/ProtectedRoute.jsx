import { Button } from 'react-bootstrap';
import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute() {
  const {
    loading,
    isAuthenticated,
    backendError,
    refreshUser,
  } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div
          className="spinner-border"
          role="status"
        >
          <span className="visually-hidden">
            Loading...
          </span>
        </div>
      </div>
    );
  }

  if (backendError && !isAuthenticated) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center vh-100 px-3 text-center gap-3">
        <div>
          <h5 className="mb-2">Backend unavailable</h5>
          <p className="text-muted mb-0" style={{ maxWidth: 420 }}>
            {backendError}
          </p>
        </div>
        <Button variant="success" onClick={refreshUser}>
          Retry
        </Button>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  return <Outlet />;
}
