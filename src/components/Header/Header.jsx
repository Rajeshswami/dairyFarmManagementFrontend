import { useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';

import { useAuth } from '../../context/AuthContext';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'U';
}

export default function Header({ onMenuToggle }) {
  const {
    user,
    logout,
  } = useAuth();

  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();

    navigate('/login', {
      replace: true,
    });
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <button
          type="button"
          className="menu-toggle"
          aria-label="Open menu"
          onClick={onMenuToggle}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <div className="header-copy">
          <h1>Dairy Farm Management</h1>
          <p>Track milk, customers, and collections</p>
        </div>
      </div>

      <div className="header-user">
        <div className="user-avatar" aria-hidden="true">
          {getInitials(user?.name)}
        </div>

        <div className="user-info">
          <strong>{user?.name}</strong>
          <small>{user?.role}</small>
        </div>

        <Button
          variant="outline-danger"
          size="sm"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    </header>
  );
}
