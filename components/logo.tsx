import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Moviepedia — Beranda">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" role="img">
          <rect x="1" y="1" width="30" height="30" rx="9" fill="currentColor" />
          <path d="M12.5 9.5l10 6.5-10 6.5V9.5z" fill="#08090d" />
        </svg>
      </span>
      <span className="logo-text">
        Movie<span>pedia</span>
      </span>
    </Link>
  );
}
