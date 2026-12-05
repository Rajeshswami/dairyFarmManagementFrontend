const TONE = {
  success: 'ed-status-success',
  warning: 'ed-status-warning',
  danger: 'ed-status-danger',
  info: 'ed-status-info',
  neutral: 'ed-status-neutral',
};

export default function StatusBadge({ label, tone = 'neutral' }) {
  return <span className={`ed-status ${TONE[tone] || TONE.neutral}`}>{label}</span>;
}
