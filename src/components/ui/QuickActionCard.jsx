import { Link } from 'react-router-dom';

export default function QuickActionCard({ to, icon, title, tone = 'mint' }) {
  return (
    <Link to={to} className={`ed-quick-card ed-tone-${tone}`}>
      <span className="ed-icon-bubble" aria-hidden="true">
        {icon}
      </span>
      <strong>{title}</strong>
      <span className="ed-quick-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
