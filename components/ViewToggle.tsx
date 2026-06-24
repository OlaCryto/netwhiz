"use client";

import { useEffect, useState } from "react";

// Flips between the single-column layout and the split two-pane layout.
// Initial value is applied before paint by the inline script in layout.tsx.
export default function ViewToggle() {
  const [split, setSplit] = useState(false);

  useEffect(() => {
    setSplit(document.documentElement.getAttribute("data-view") === "split");
  }, []);

  function toggle() {
    const next = split ? "single" : "split";
    const apply = () => {
      document.documentElement.setAttribute("data-view", next);
      try {
        localStorage.setItem("view", next);
      } catch {
        // ignore
      }
      setSplit(!split);
    };
    // Browser crossfades the single ⇄ split layout morph where supported.
    const d = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (d.startViewTransition) d.startViewTransition(apply);
    else apply();
  }

  return (
    <button
      className="ctl-btn"
      onClick={toggle}
      aria-label="Toggle split view"
      aria-pressed={split}
      title={split ? "Single-column view" : "Split view"}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <line x1="12" y1="4" x2="12" y2="20" />
      </svg>
    </button>
  );
}
