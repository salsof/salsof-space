const cups = {
  matcha: (
    <svg viewBox="0 0 64 72" aria-hidden="true">
      <path d="M40 4 L34 30" stroke="#e8789a" strokeWidth="5" strokeLinecap="round" />
      <path d="M12 18 H52 L46 66 Q45 70 40 70 H24 Q19 70 18 66 Z" fill="#f6fbfd" />
      <path d="M15 32 H49 L45 64 Q44 67 40 67 H24 Q20 67 19 64 Z" fill="#a9cd8f" />
      <path d="M15 32 H49 L47 46 Q32 54 17 46 Z" fill="#f4f7e4" />
      <rect x="21" y="26" width="10" height="10" rx="3" fill="#fff" opacity=".85" transform="rotate(-12 26 31)" />
      <rect x="34" y="30" width="9" height="9" rx="3" fill="#fff" opacity=".7" transform="rotate(16 38 34)" />
    </svg>
  ),
  chamomile: (
    <svg viewBox="0 0 64 72" aria-hidden="true">
      <path d="M24 24 q-6 -8 0 -16 M36 24 q-6 -8 0 -16" stroke="#d9c6b4" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="30" cy="66" rx="28" ry="5" fill="#e3d6f4" />
      <path d="M50 40 q14 0 8 12 q-4 6 -12 6" stroke="#cdbbf0" strokeWidth="5" fill="none" />
      <path d="M8 32 H52 Q52 64 30 64 Q8 64 8 32 Z" fill="#cdbbf0" />
      <ellipse cx="30" cy="32" rx="22" ry="5" fill="#f6dd8d" />
      <g fill="#fff">
        <circle cx="30" cy="44" r="4" />
        <circle cx="30" cy="54" r="4" />
        <circle cx="25" cy="49" r="4" />
        <circle cx="35" cy="49" r="4" />
      </g>
      <circle cx="30" cy="49" r="3.5" fill="#f3bd4a" />
    </svg>
  ),
  chocolate: (
    <svg viewBox="0 0 64 72" aria-hidden="true">
      <path d="M22 22 q-6 -8 0 -16 M38 22 q-6 -8 0 -16" stroke="#d9c6b4" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M48 40 q14 0 10 12 q-3 8 -13 7" stroke="#f2a9bd" strokeWidth="6" fill="none" />
      <path d="M8 30 H50 V60 Q50 68 40 68 H18 Q8 68 8 60 Z" fill="#f2a9bd" />
      <ellipse cx="29" cy="30" rx="21" ry="6" fill="#8a5644" />
      <rect x="18" y="24" width="10" height="8" rx="3" fill="#fff7ee" transform="rotate(-14 23 28)" />
      <rect x="31" y="25" width="10" height="8" rx="3" fill="#ffe3ea" transform="rotate(12 36 29)" />
    </svg>
  )
};

export default function Cup({ drink }) {
  return cups[drink];
}
