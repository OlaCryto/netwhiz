// Reusable SVG icons. These previously lived inline and were
// duplicated across the page (the checkmark alone appeared ~12 times).

type IconProps = React.SVGProps<SVGSVGElement>;

const strokeProps = {
  fill: "none",
  stroke: "currentColor" as const,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function MoonIcon(props: IconProps) {
  return (
    <svg
      className="moon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      strokeWidth="2"
      {...strokeProps}
      {...props}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <svg
      className="sun"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      strokeWidth="2"
      {...strokeProps}
      {...props}
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      strokeWidth="2"
      {...strokeProps}
      {...props}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      strokeWidth="2"
      {...strokeProps}
      {...props}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

// Large checkmark used in the services list.
export function CheckIcon(props: IconProps) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      strokeWidth="3"
      {...strokeProps}
      {...props}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// Small checkmark used in the pricing feature lists.
export function CheckMiniIcon(props: IconProps) {
  return (
    <svg
      className="check-mini"
      viewBox="0 0 24 24"
      strokeWidth="3"
      {...strokeProps}
      {...props}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
