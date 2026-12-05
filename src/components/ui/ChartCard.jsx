export default function ChartCard({
  title,
  subtitle,
  actions = null,
  children,
  className = '',
}) {
  return (
    <section className={`ed-chart-card ${className}`.trim()}>
      <div className="ed-section-head">
        <div>
          {title ? <h2>{title}</h2> : null}
          {subtitle ? <p className="ed-chart-sub">{subtitle}</p> : null}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}
