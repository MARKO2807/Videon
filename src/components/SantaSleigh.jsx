// Neon line-art sleigh, drawn facing right: Santa waving, a sack of gifts and
// two galloping reindeer, the lead one with a glowing red nose. Winter.jsx
// flies it across the screen and mirrors it for right-to-left passes.

function Reindeer({ x, y, lead = false }) {
  return (
    <g transform={`translate(${x} ${y})`} className={lead ? "rd rd--lead" : "rd"}>
      <g className="rd-legs rd-legs--back">
        <path d="M17 31 L9 38 L3 37 M21 32 L14 41 L8 42" />
      </g>
      <g className="rd-legs rd-legs--front">
        <path d="M40 31 L49 38 L55 36 M35 32 L42 41 L48 42" />
      </g>
      <path
        className="rd-body"
        d="M8 22 Q10 14 24 15 Q36 16 42 18 L48 8 Q50 3 55 4 Q62 6 64 10 Q60 12 56 12 L50 22 Q48 32 38 33 Q24 35 14 32 Q6 30 8 22 Z"
      />
      <path className="rd-antler" d="M55 5 L52 -4 L48 -7 M52 -4 L55 -9 M53 1 L47 -1 M58 5 L60 -3 L64 -6 M60 -3 L58 -8" />
      <path className="rd-antler" d="M8 21 L3 17 M53 6 L48 5" />
      <circle cx="58.5" cy="7.6" r="1.1" fill="#eafffe" />
      <path className="rd-collar" d="M44 19 Q47 25 51 22" />
      <circle cx="47.5" cy="23.4" r="1.7" fill="#ffd36b" />
      {lead ? (
        <g className="rd-nose">
          <circle cx="64" cy="10" r="7" fill="#ff2d55" opacity="0.28" />
          <circle cx="64" cy="10" r="4.4" fill="#ff2d55" opacity="0.45" />
          <circle cx="64" cy="10" r="2.8" fill="#ff5a76" />
        </g>
      ) : (
        <circle cx="64" cy="10" r="1.7" fill="#0a2a2e" stroke="#7afdff" strokeWidth="0.8" />
      )}
    </g>
  );
}

export default function SantaSleigh() {
  return (
    <svg className="santa-svg" viewBox="0 10 300 96" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="vd-sleigh-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6e1238" />
          <stop offset="1" stopColor="#06262b" />
        </linearGradient>
      </defs>

      {/* reins, behind everything else */}
      <path className="santa-reins" d="M99 60 Q148 84 197 69 M197 69 Q236 74 273 59" />

      {/* gifts and sack */}
      <rect x="40" y="17" width="10" height="10" rx="1.5" fill="#0b3b40" stroke="#7afdff" strokeWidth="1.2" transform="rotate(14 45 22)" />
      <rect x="27" y="14" width="13" height="12" rx="1.5" fill="#ff2d7a" stroke="#ffc8de" strokeWidth="1" />
      <path d="M33.5 14 V26 M27 19.5 H40" stroke="#ffd36b" strokeWidth="1.6" />
      <path d="M33.5 14 Q29 9 31 13 M33.5 14 Q38 9 36 13" stroke="#ffd36b" strokeWidth="1.3" fill="none" />
      <path className="santa-sack" d="M22 60 Q16 34 32 30 L30 24 Q36 22 40 24 L38 30 Q54 34 50 62 Z" />
      <path d="M30 29.5 Q35 31.5 40 29.5" stroke="#ffd36b" strokeWidth="1.4" fill="none" />

      {/* Santa */}
      <g className="santa-wave">
        <path d="M62 57 Q55 49 57 40" stroke="#ff2d7a" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="57.5" cy="38" r="3.6" fill="#fafafa" />
      </g>
      <circle cx="70" cy="64" r="16" fill="#ff2d7a" stroke="#ffc8de" strokeWidth="1" />
      <path d="M55 66 H85" stroke="#1a060d" strokeWidth="3.4" />
      <rect x="66.5" y="63.6" width="6" height="4.8" rx="1" fill="none" stroke="#ffd36b" strokeWidth="1.3" />
      <circle cx="76" cy="42" r="8" fill="#ffd9c2" />
      <path d="M68 44 Q69 57 77 57 Q85 56 85 44 Q77 49 68 44 Z" fill="#fafafa" />
      <circle cx="79.5" cy="40.6" r="1.1" fill="#1a060d" />
      <path d="M67 39 Q68 26 80 25 Q92 25 97 33 Q90 30 85 31 Q86 36 86 39 Z" fill="#ff2d7a" />
      <rect x="65" y="36.5" width="22" height="5" rx="2.5" fill="#fafafa" />
      <circle cx="97.5" cy="34" r="3.3" fill="#fafafa" />
      <path d="M80 60 Q90 65 98 60" stroke="#ff2d7a" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="99" cy="59.5" r="3.4" fill="#fafafa" />

      {/* sleigh */}
      <path className="santa-sleigh" d="M12 50 Q10 88 34 90 L96 90 Q114 90 118 70 Q104 74 92 74 L50 74 Q44 56 24 50 Z" />
      <path d="M38 84 Q50 77 61 83 Q72 89 85 81" stroke="#7afdff" strokeWidth="1.1" fill="none" opacity="0.7" />
      <circle cx="96" cy="82" r="1.6" fill="#ffd36b" />
      <circle cx="26" cy="70" r="1.6" fill="#ffd36b" />
      <path className="santa-runner" d="M34 90 V101 M88 90 V101 M12 101 Q2 101 4 94 M12 101 H100 Q116 101 120 88 Q122 79 114 80" />

      <Reindeer x={150} y={46} />
      <Reindeer x={226} y={36} lead />
    </svg>
  );
}
