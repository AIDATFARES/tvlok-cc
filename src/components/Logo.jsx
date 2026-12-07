'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: a rose disc with an open ice-blue ring and a white play triangle (same drawing as public/brand/tvlok-mark.svg). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <circle cx="32" cy="32" r="32" fill="#c92a63" />
      <circle cx="32" cy="32" r="24.5" fill="none" stroke="#a9d2ee" strokeWidth="3" strokeDasharray="120 34" strokeLinecap="round" />
      <path d="M26 20.5v23l19-11.5z" fill="#ffffff" />
    </svg>
  );
}

/** TVLok logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="TVLok IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">TV<span>Lok</span></span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
