export default function BrandMark({ className = '' }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="14" fill="currentColor" opacity="0.14" />
        <path
          fill="currentColor"
          d="M12.5 28.5c0-6.351 5.149-11.5 11.5-11.5h.75c4.556 0 8.25 3.694 8.25 8.25V26.5c0 1.381-1.119 2.5-2.5 2.5H24c-.828 0-1.5.672-1.5 1.5v2c0 1.105-.895 2-2 2h-2.25c-3.176 0-5.75-2.574-5.75-5.75v-.25z"
        />
        <circle cx="20.5" cy="22.5" r="1.7" fill="#0B4632" opacity="0.55" />
        <circle cx="27.5" cy="22.5" r="1.7" fill="#0B4632" opacity="0.55" />
        <ellipse cx="24" cy="27" rx="2.4" ry="1.6" fill="#FFF1C5" />
      </svg>
    </div>
  );
}
