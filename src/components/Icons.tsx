// Small line-icon set (24px grid, 1.8 stroke) — same set Selmo itself uses,
// kept here as its own tiny copy since Luxe Layers is deliberately a
// separate codebase (see README).
type P = { className?: string };
const base = (className = "h-6 w-6") => ({
  className,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const IconLock = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </svg>
);
export const IconTruck = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
    <circle cx="7" cy="18" r="1.8" />
    <circle cx="17.5" cy="18" r="1.8" />
  </svg>
);
export const IconTransfer = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M4 8h14M14 4l4 4-4 4" />
    <path d="M20 16H6M10 12l-4 4 4 4" />
  </svg>
);
export const IconCard = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
    <path d="M2.5 9.5h19" />
    <path d="M6 14.5h4" />
  </svg>
);
export const IconArrow = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
