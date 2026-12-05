import StatusBadge from './StatusBadge';

export default function CustomerCard({
  name,
  mobile,
  morningQty,
  eveningQty,
  balance,
  rate,
  address,
  active = true,
  actions = null,
  isHindi = false,
  tone = 'mint',
}) {
  return (
    <article className={`ed-entity-card ed-tone-${tone}`}>
      <div className="d-flex justify-content-between align-items-start gap-2">
        <div>
          <h3>{name}</h3>
          <p className="ed-entity-meta mb-0">{mobile || '—'}</p>
          {address ? <p className="ed-entity-meta mb-0">{address}</p> : null}
        </div>
        <StatusBadge
          tone={active ? 'success' : 'neutral'}
          label={active ? (isHindi ? 'चालू' : 'Active') : isHindi ? 'बंद' : 'Inactive'}
        />
      </div>
      <div className="d-flex flex-wrap gap-3 mt-3">
        <div>
          <div className="ed-entity-meta">{isHindi ? 'सुबह' : 'Morning'}</div>
          <strong>{morningQty ?? '—'}</strong>
        </div>
        <div>
          <div className="ed-entity-meta">{isHindi ? 'शाम' : 'Evening'}</div>
          <strong>{eveningQty ?? '—'}</strong>
        </div>
        {balance != null && (
          <div>
            <div className="ed-entity-meta">{isHindi ? 'बाकी' : 'Balance'}</div>
            <strong>{balance}</strong>
          </div>
        )}
        {rate != null && (
          <div>
            <div className="ed-entity-meta">{isHindi ? 'दूध का भाव' : 'Milk rate'}</div>
            <strong>{rate}</strong>
          </div>
        )}
      </div>
      {actions ? <div className="ed-entity-actions">{actions}</div> : null}
    </article>
  );
}
