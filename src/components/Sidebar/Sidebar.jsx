import { NavLink } from 'react-router-dom';

import BrandMark from '../BrandMark';

const menuItems = [
  {
    label: 'Dashboard',
    path: '/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
      </svg>
    ),
  },
  {
    label: 'Customers',
    path: '/customers',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3.5 19c.8-3.2 2.9-4.8 5.5-4.8S13.7 15.8 14.5 19" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M16.2 14.4c2 .3 3.5 1.6 4.3 4.6" />
      </svg>
    ),
  },
  {
    label: 'Animals',
    path: '/animals',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 15c0-3.5 2.5-6 5.5-6S18 11.5 18 15v1.5c0 1-.8 1.8-1.8 1.8H12c-.6 0-1 .4-1 1V21" />
        <circle cx="10" cy="12.5" r="0.8" fill="currentColor" />
        <circle cx="14.5" cy="12.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Milk Production',
    path: '/milk-production',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 10h8l-.8 9.2a2 2 0 0 1-2 1.8h-2.4a2 2 0 0 1-2-1.8L8 10Z" />
        <path d="M9.5 10V8.5A2.5 2.5 0 0 1 12 6a2.5 2.5 0 0 1 2.5 2.5V10" />
      </svg>
    ),
  },
  {
    label: 'Milk Delivery',
    path: '/milk-delivery',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 16h11V8H8.5L7 10H3v6Z" />
        <path d="M14 11h3.5L20 14v2h-6v-5Z" />
        <circle cx="7" cy="17.5" r="1.5" />
        <circle cx="17" cy="17.5" r="1.5" />
      </svg>
    ),
  },
  {
    label: 'Bills',
    path: '/bills',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 3.5h10a1 1 0 0 1 1 1V20l-2-1.2L14 20l-2-1.2L10 20l-2-1.2L6 20V4.5a1 1 0 0 1 1-1Z" />
        <path d="M9 8h6M9 12h6M9 16h3.5" />
      </svg>
    ),
  },
  {
    label: 'Payments',
    path: '/payments',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="6" width="17" height="12" rx="2" />
        <path d="M3.5 10h17" />
        <path d="M8 14.5h3" />
      </svg>
    ),
  },
  {
    label: 'Reports',
    path: '/reports',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 19V9.5M10.5 19V5M16 19v-6.5M21 19H3" />
      </svg>
    ),
  },
];

export default function Sidebar({ open = false, onNavigate }) {
  return (
    <aside className={`sidebar${open ? ' open' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-mark">
          <BrandMark />
        </div>

        <div>
          <div className="brand-title">अपनी डेयरी</div>
          <div className="brand-subtitle">Farm operations</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-label">Menu</div>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' active' : ''}`
            }
            onClick={onNavigate}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        Fresh records. Clear billing. Steady dairy days.
      </div>
    </aside>
  );
}
