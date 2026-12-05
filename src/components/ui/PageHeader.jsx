export default function PageHeader({
  kicker,
  title,
  subtitle,
  actions = null,
  children = null,
}) {
  return (
    <header className="ed-page-header">
      <div>
        {kicker ? <span className="ed-kicker">{kicker}</span> : null}
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
        {children}
      </div>
      {actions ? <div className="ed-page-actions">{actions}</div> : null}
    </header>
  );
}
