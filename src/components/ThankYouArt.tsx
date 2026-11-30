// Copied from the DPS Nacharam landing pages (dpsnacharam-lps/src/components/lp/ThankYouArt.tsx).
import type { CSSProperties } from "react";

/** Stagger index for the confetti's pop-in (see .lp-thank-you__confetti in globals.css). */
const at = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * The thank-you page's illustration: an open orange envelope on a soft peach
 * blob; the letter rises out of it, a green check stamp pops on and confetti
 * pops in and floats (animations in globals.css, off for reduced motion).
 * Drawn inline (no image request) and decorative only.
 */
export function ThankYouArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 240" className={`lp-thank-you__art ${className}`} aria-hidden="true" focusable="false">
      {/* soft blob and shadow */}
      <path d="M118 52c30-30 98-36 136-10s52 74 38 112-58 64-104 66-92-14-106-50 6-88 36-118z" fill="#fdebd3" />
      <ellipse cx="180" cy="200" rx="84" ry="7" fill="#f3c99a" opacity="0.55" />

      {/* envelope back and open flap */}
      <rect x="105" y="100" width="150" height="90" rx="4" fill="#ef8a22" />
      <path d="M105 102 180 46l75 56z" fill="#ef8a22" />

      {/* letter */}
      <g className="lp-thank-you__letter">
        <rect x="126" y="56" width="108" height="98" rx="3" fill="#ffffff" stroke="#e4e4e4" strokeWidth="1.5" />
        <rect x="140" y="74" width="80" height="5" rx="2.5" fill="#e6e6e6" />
        <rect x="140" y="88" width="80" height="5" rx="2.5" fill="#e6e6e6" />
        <rect x="140" y="102" width="56" height="5" rx="2.5" fill="#e6e6e6" />
      </g>

      {/* envelope pocket */}
      <path d="M105 100 180 150 105 190z" fill="#f79a2e" />
      <path d="M255 100 180 150 255 190z" fill="#f79a2e" />
      <path d="M105 190 180 136l75 54z" fill="#fbad4c" />

      {/* check stamp on the letter's corner */}
      <g className="lp-thank-you__stamp">
        <circle cx="236" cy="62" r="17" fill="var(--color-green)" stroke="#ffffff" strokeWidth="3" />
        <path d="m228 62 6 6 11-12" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* confetti */}
      <g className="lp-thank-you__confetti">
        <circle style={at(0)} cx="58" cy="96" r="6" fill="none" stroke="#4fb3e8" strokeWidth="2.5" />
        <path style={at(1)} d="M94 64v18M85 73h18" stroke="#e86fb0" strokeWidth="2.5" strokeLinecap="round" />
        <path style={at(2)} d="m80 128 8 14H72z" fill="none" stroke="#f2c230" strokeWidth="2.5" strokeLinejoin="round" />
        <path style={at(3)} d="m98 150 12 12m0-12-12 12" stroke="#2fbf8f" strokeWidth="2.5" strokeLinecap="round" />
        <circle style={at(4)} cx="70" cy="190" r="6" fill="none" stroke="#1f1f1f" strokeWidth="2.5" />
        <path style={at(5)} d="M278 52v16M270 60h16" stroke="#4fd0e0" strokeWidth="2.5" strokeLinecap="round" />
        <circle style={at(6)} cx="318" cy="96" r="6" fill="none" stroke="#f2c230" strokeWidth="2.5" />
        <path style={at(7)} d="m296 118 8 13h-16z" fill="none" stroke="#b07de8" strokeWidth="2.5" strokeLinejoin="round" />
        <circle style={at(8)} cx="304" cy="172" r="6" fill="none" stroke="#2fbf8f" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
