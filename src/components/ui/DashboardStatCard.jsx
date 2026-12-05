export default function DashboardStatCard({
  icon,
  label,
  value,
  note,
  tone = 'mint',
}) {
  return (
    <article className={`ed-stat-card ed-tone-${tone}`}>
      <div className="ed-stat-top">
        <span className="ed-icon-bubble" aria-hidden="true">
          {icon}
        </span>
        <span className="ed-stat-label">{label}</span>
      </div>
      <strong className="ed-stat-value">{value}</strong>
      {note ? <span className="ed-stat-note">{note}</span> : null}
    </article>
  );
}
