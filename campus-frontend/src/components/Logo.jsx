export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" fill="#4f46e5" />
      <path d="M50 20 L85 38 L50 56 L15 38 Z" fill="white" />
      <path d="M28 45 V65 Q50 78 72 65 V45 L50 56 Z" fill="white" opacity="0.85" />
      <circle cx="85" cy="38" r="3" fill="white" />
      <line x1="85" y1="38" x2="85" y2="55" stroke="white" strokeWidth="2" />
    </svg>
  );
}