export default function StatCard({
  title,
  value,
  subtitle,
  tone = 'mint',
}) {
  return (
    <div className="stat-card" data-tone={tone}>
      <div className="stat-title">
        {title}
      </div>

      <div className="stat-value">
        {value}
      </div>

      {subtitle && (
        <div className="stat-subtitle">
          {subtitle}
        </div>
      )}
    </div>
  );
}
