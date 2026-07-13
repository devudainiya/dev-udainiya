export default function ParchmentBackground() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 340 560"
      preserveAspectRatio="none"
      aria-hidden="true"
    >

      <defs>
        <linearGradient id="paper" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#f7f0de" />
          <stop offset="45%" stopColor="#efe1bf" />
          <stop offset="100%" stopColor="#d8ba83" />
        </linearGradient>

        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="12"
            stdDeviation="10"
            floodOpacity=".18"
          />
        </filter>
      </defs>

      <path
  filter="url(#shadow)"
  fill="url(#paper)"
  stroke="#c7a26a"
  strokeWidth="1.2"
  d="
M54 40

Q72 18 100 24

L240 24

Q268 18 286 40

L286 500

Q282 522 254 532

L86 532

Q58 522 54 500

Z
"
/>
    </svg>
  );
}