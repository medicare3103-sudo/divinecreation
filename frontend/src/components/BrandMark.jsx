export default function BrandMark({ light = false, size = 38 }) {
  const stroke = light ? '#D1BA88' : '#8E7340';
  const accent = light ? '#F7F4ED' : '#651F32';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {/* Outer hairline diamond/arch architectural crest */}
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="2"
        stroke={stroke}
        strokeWidth="1.2"
      />
      {/* Refined Mughal-inspired pointed arch silhouette */}
      <path
        d="M11 35V22.5C11 16.5 16.2 12.2 22 8.5C27.8 12.2 33 16.5 33 22.5V35"
        stroke={stroke}
        strokeWidth="1.35"
      />
      {/* Minimal interwoven warp/weft geometric monogram */}
      <path d="M17 31L22 18L27 31" stroke={accent} strokeWidth="1.4" />
      <path d="M15.5 26H28.5" stroke={stroke} strokeWidth="1.2" />
      <circle cx="22" cy="13.5" r="1.5" fill={stroke} />
    </svg>
  );
}
