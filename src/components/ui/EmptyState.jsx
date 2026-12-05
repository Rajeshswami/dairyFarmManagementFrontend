export default function EmptyState({
  icon = '📭',
  title,
  description,
  action = null,
}) {
  return (
    <div className="ed-empty">
      <div className="ed-empty-icon" aria-hidden="true">
        {icon}
      </div>
      {title ? <h3 className="h5 mb-1">{title}</h3> : null}
      {description ? <p className="mb-3">{description}</p> : null}
      {action}
    </div>
  );
}
