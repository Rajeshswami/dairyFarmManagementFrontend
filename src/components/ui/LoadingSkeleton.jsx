export default function LoadingSkeleton({ variant = 'dashboard' }) {
  if (variant === 'cards') {
    return (
      <div className="ed-entity-grid" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="ed-skeleton" key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="ed-page" aria-busy="true" aria-live="polite">
      <div className="ed-skeleton" style={{ minHeight: 150 }} />
      <div className="ed-skeleton-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="ed-skeleton" key={index} />
        ))}
      </div>
      <div className="ed-dash-split">
        <div className="ed-skeleton" style={{ minHeight: 260 }} />
        <div className="ed-skeleton" style={{ minHeight: 260 }} />
      </div>
    </div>
  );
}
