"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const ITEMS = [
  { name: "Favour Hair Luxe", href: "#favourhairluxe", img: "/assets/favourhairluxe/home.webp" },
  { name: "ZEST", href: "#zest", img: "/assets/zest/website.webp" },
  { name: "Vision On Ice", href: "#visiononice", img: "/assets/visiononice/home.webp" },
  { name: "09 Cinema (design concept)", href: "#09cinema", img: "/assets/09cinema/home.webp" },
  { name: "Cravely", href: "#cravely", img: "/assets/cravely/home.png" },
  { name: "Cre8", href: "#cre8", img: "/assets/cre8/home-full.png" },
  { name: "Evalanche", href: "#evalanche", img: "/assets/evalanche/home-full.png" },
  { name: "ArenaTrade Redesign", href: "#arenatrade", img: "/assets/arenatrade/home-full.png" },
];

// Selected-work list with a preview card that follows the cursor.
// The card is portaled to <body> so no ancestor can clip it, and its
// position is clamped to stay fully on screen.
export default function WorkList() {
  const [active, setActive] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  function move(e: React.MouseEvent) {
    const el = previewRef.current;
    if (!el) return;
    const cw = el.offsetWidth || 244;
    const ch = el.offsetHeight || 244;
    const m = 16;
    // Prefer the cursor's right; flip left if it would overflow.
    let x = e.clientX + 24;
    if (x + cw > window.innerWidth - m) x = e.clientX - 24 - cw;
    x = Math.max(m, Math.min(x, window.innerWidth - cw - m));
    const y = Math.max(
      ch / 2 + m,
      Math.min(e.clientY, window.innerHeight - ch / 2 - m),
    );
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }

  return (
    <section className="bio-list">
      <h2 className="bio-list-h">Selected work</h2>
      <ul onMouseLeave={() => setActive(null)}>
        {ITEMS.map((it, i) => (
          <li key={it.name}>
            <a
              className="bio-link"
              href={it.href}
              onMouseEnter={() => setActive(i)}
              onMouseMove={move}
            >
              {it.name}
              <span className="arr" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>

      {mounted &&
        createPortal(
          <div
            ref={previewRef}
            className={`work-preview${active !== null ? " is-on" : ""}`}
            aria-hidden="true"
          >
            {ITEMS.map((it, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={it.name}
                src={it.img}
                alt=""
                className={active === i ? "on" : ""}
              />
            ))}
          </div>,
          document.body,
        )}
    </section>
  );
}
