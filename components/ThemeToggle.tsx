"use client";

import { MoonIcon, SunIcon } from "./icons";

// Initial theme is set before paint by the inline script in app/layout.tsx.
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const apply = () => {
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        // ignore
      }
    };
    // Smooth crossfade where supported.
    const d = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (d.startViewTransition) d.startViewTransition(apply);
    else apply();
  }

  return (
    <button
      className="theme-toggle"
      id="theme-toggle"
      aria-label="Toggle theme"
      onClick={toggle}
    >
      <MoonIcon />
      <SunIcon />
    </button>
  );
}
