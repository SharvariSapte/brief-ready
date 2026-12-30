export function PenguinLogo({ size = 32, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Penguin logo"
      className={className}
    >
      <ellipse cx="32" cy="35" rx="17" ry="21" fill="#18181B" />
      <ellipse cx="32" cy="39" rx="11.5" ry="15.5" fill="#FFFFFF" />
      <circle cx="26.5" cy="24.5" r="2.2" fill="#FFFFFF" />
      <circle cx="37.5" cy="24.5" r="2.2" fill="#FFFFFF" />
      <path d="M28 29.5L32 35L36 29.5Z" fill="#F59E0B" />
      <ellipse cx="24" cy="56" rx="5.5" ry="2.8" fill="#F59E0B" />
      <ellipse cx="40" cy="56" rx="5.5" ry="2.8" fill="#F59E0B" />
    </svg>
  );
}
