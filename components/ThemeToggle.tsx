"use client";

import { MoonIcon, SunIcon } from "./icons";

// The initial theme is set before paint by the inline script in app/layout.tsx,
// so here we only handle the toggle click and persist the choice.
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore (e.g. storage disabled)
    }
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
