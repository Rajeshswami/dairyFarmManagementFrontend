export default function PastelInfoCard({
  title,
  subtitle,
  tone = 'white',
  actions = null,
  children,
  className = '',
}) {
  return (
    <article className={`ed-pastel-card ed-tone-${tone} ${className}`.trim()}>
      {(title || actions) && (
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <div>
            {title ? <h3>{title}</h3> : null}
            {subtitle ? <p className="ed-chart-sub mb-0">{subtitle}</p> : null}
          </div>
          {actions}
        </div>
      )}
      {children}
    </article>
  );
}
