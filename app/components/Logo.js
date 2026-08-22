export default function Logo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="brand-logo-mark"
    >
      <defs>
        <linearGradient id="sprintaiGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#58a6ff" />
          <stop offset="100%" stopColor="#bc8cff" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#sprintaiGrad)" fillOpacity="0.16" />
      <rect x="1" y="1" width="38" height="38" rx="11" stroke="url(#sprintaiGrad)" strokeWidth="1.4" />
      {/* Forward chevrons — "sprint" motion mark */}
      <path d="M13 12l7 8-7 8" stroke="url(#sprintaiGrad)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12l7 8-7 8" stroke="url(#sprintaiGrad)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
    </svg>
  );
}
