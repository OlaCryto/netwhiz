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

// GitHub mark (filled).
export function GitHubIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.2 3.44 9.6 8.21 11.16.6.11.82-.25.82-.55v-1.92c-3.34.73-4.04-1.62-4.04-1.62-.55-1.4-1.34-1.78-1.34-1.78-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.25 1.84 1.25 1.07 1.85 2.81 1.32 3.5 1.01.11-.78.42-1.32.76-1.62-2.67-.31-5.47-1.35-5.47-5.99 0-1.32.47-2.41 1.24-3.26-.12-.31-.54-1.55.12-3.23 0 0 1.01-.33 3.3 1.25a11.4 11.4 0 0 1 3-.41c1.02 0 2.05.14 3 .41 2.28-1.58 3.29-1.25 3.29-1.25.66 1.68.24 2.92.12 3.23.77.85 1.24 1.94 1.24 3.26 0 4.65-2.81 5.67-5.49 5.97.43.38.81 1.12.81 2.26v3.35c0 .3.22.66.83.55C20.56 21.88 24 17.49 24 12.29 24 5.78 18.63.5 12 .5z" />
    </svg>
  );
}

// X (Twitter) logo.
export function XIcon(props: IconProps) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z" />
    </svg>
  );
}

// Mail / envelope (stroke).
export function MailIcon(props: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      strokeWidth="1.8"
      {...strokeProps}
      {...props}
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
