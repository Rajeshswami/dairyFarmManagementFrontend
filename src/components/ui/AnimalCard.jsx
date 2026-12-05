import StatusBadge from './StatusBadge';

export default function AnimalCard({
  name,
  tagNumber,
  gender,
  status,
  note,
  actions = null,
  isHindi = false,
  tone = 'sky',
}) {
  const active =
    String(status || '').toUpperCase() === 'ACTIVE' || status === true;

  return (
    <article className={`ed-entity-card ed-tone-${tone}`}>
      <div className="d-flex justify-content-between align-items-start gap-2">
        <div>
          <h3>{name || (isHindi ? 'पशु' : 'Animal')}</h3>
          <p className="ed-entity-meta mb-0">
            {isHindi ? 'टैग' : 'Tag'}: {tagNumber || '—'}
          </p>
        </div>
        <StatusBadge
          tone={active ? 'success' : 'warning'}
          label={active ? (isHindi ? 'चालू' : 'Active') : isHindi ? 'बंद' : 'Inactive'}
        />
      </div>
      <div className="d-flex flex-wrap gap-3 mt-3">
        <div>
          <div className="ed-entity-meta">{isHindi ? 'लिंग' : 'Gender'}</div>
          <strong>{gender || '—'}</strong>
        </div>
        {note ? (
          <div>
            <div className="ed-entity-meta">{isHindi ? 'नोट' : 'Note'}</div>
            <strong>{note}</strong>
          </div>
        ) : null}
      </div>
      {actions ? <div className="ed-entity-actions">{actions}</div> : null}
    </article>
  );
}
