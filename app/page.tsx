import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import {
  CalendarIcon,
  CheckIcon,
  CheckMiniIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { contact, faqs, pricingTiers, services } from "@/lib/content";

export default function Home() {
  return (
    <>
      <ThemeToggle />

      <main className="page-wide">
        {/* ===================== HERO ===================== */}
        <header className="hero-block">
          <span className="hero-eyebrow">
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--accent)",
                display: "inline-block",
              }}
            />
            Available for new work
          </span>
          <p className="hero-stats">
            One live full-stack platform shipped. One full mobile product
            designed end-to-end. Ado-Ekiti, Nigeria.
          </p>
          <h1 className="hero-headline">
            A solo product, brand, and engineering studio{" "}
            <span className="accent">for clients who care about quality.</span>
          </h1>
          <p className="hero-sub">
            I design and build complete digital products — brand, interface,
            frontend, backend, and launch. Solo, focused, and fast.
          </p>
          <div className="hero-ctas">
            <a className="btn-primary" href={contact.whatsappBook}>
              <CalendarIcon />
              Book a meeting
            </a>
            <a className="btn-secondary" href={contact.whatsapp}>
              <WhatsAppIcon />
              Message on WhatsApp
            </a>
          </div>
        </header>

        {/* ===================== SHOWCASE ===================== */}
        <section className="showcase">
          <div className="showcase-section-h">
            <h2>Selected Work</h2>
            <span className="count">02 projects</span>
          </div>

          {/* Cravely */}
          <article className="showcase-item">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Product · Mobile</span>
              <span className="showcase-meta-right">
                Solo Designer &amp; Developer · 2026
              </span>
            </div>
            <h2 className="showcase-title">Cravely</h2>
            <p className="showcase-tagline">
              A minimal food ordering experience, designed end‑to‑end — brand to
              working prototype.
            </p>

            <div className="showcase-cover">
              <Image
                src="/assets/cravely/home.png"
                alt="Cravely home screen"
                width={445}
                height={970}
                priority
              />
            </div>

            <div className="showcase-grid">
              <Image
                src="/assets/cravely/restaurant.png"
                alt="Restaurant menu page"
                width={446}
                height={972}
              />
              <Image
                src="/assets/cravely/food.png"
                alt="Food detail page"
                width={446}
                height={969}
              />
              <Image
                src="/assets/cravely/cart.png"
                alt="Cart view"
                width={446}
                height={964}
              />
              <Image
                src="/assets/cravely/payment.png"
                alt="Payment screen"
                width={447}
                height={966}
              />
              <Image
                src="/assets/cravely/track.png"
                alt="Live order tracking"
                width={444}
                height={970}
              />
            </div>

            <div className="showcase-body">
              <div>
                <p>
                  A self‑initiated exploration of how food ordering should feel —
                  calm, minimal, fast. I took the product from UX research and
                  screen‑by‑screen design through a complete mobile design system
                  to a working interactive prototype.
                </p>
                <p>
                  Key product decisions: persistent cart, real‑time order
                  tracking, frictionless one‑tap reorder, and a deliberate
                  black‑and‑white visual language with sparing orange only on
                  live status.{" "}
                  <a
                    href="/concept"
                    style={{
                      fontWeight: 600,
                      borderBottom: "1px solid var(--ink)",
                      color: "var(--ink)",
                    }}
                  >
                    View the interactive prototype →
                  </a>
                </p>
              </div>
              <div className="showcase-stack">
                <strong>Design</strong>
                UX research, 19 mobile screens, design tokens, full identity
                system
                <strong>Stack</strong>
                React Native (Expo), TypeScript, NativeWind, Supabase auth +
                realtime
                <strong>Owned</strong>
                Brand, UI, frontend, backend wiring
              </div>
            </div>
          </article>

          {/* Cre8 */}
          <article className="showcase-item">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Product · Full-Stack</span>
              <span className="showcase-meta-right">
                Founder &amp; Builder · Launched 2026
              </span>
            </div>
            <h2 className="showcase-title">Cre8</h2>
            <p className="showcase-tagline">
              A complete live platform — designed, built, and shipped solo.
              Concept to public launch.
            </p>

            <div
              className="showcase-cover"
              style={{ background: "#0a0a0a", padding: "var(--s-6)" }}
            >
              <Image
                src="/assets/cre8/home-full.png"
                alt="Cre8 home — trending markets, leaderboard, sidebar nav"
                width={2880}
                height={1800}
                sizes="(max-width: 720px) 100vw, 700px"
                style={{
                  borderRadius: "var(--r-md)",
                  boxShadow: "0 24px 64px -16px rgba(0,0,0,0.5)",
                  maxHeight: "620px",
                  width: "auto",
                  height: "auto",
                }}
              />
            </div>

            <div className="showcase-body">
              <div>
                <p>
                  A live fair‑launch token platform on the Avalanche network,
                  built end‑to‑end as a solo founder. The user interface, the
                  real‑time backend, the on‑chain logic, and the deployment
                  infrastructure — all designed and shipped by one person.
                </p>
                <p>
                  What it does: bonding‑curve trading, automatic DEX graduation,
                  locked liquidity, and creator earnings paid out per trade. The
                  hard parts — real‑time price discovery, WebSocket fanout to
                  many concurrent users, on‑chain reentrancy guards, embedded
                  wallet auth — are all production code, not demo.
                </p>
              </div>
              <div className="showcase-stack">
                <strong>Frontend</strong>
                React 19, TypeScript, Vite, viem, TanStack Query, Tailwind,
                shadcn/ui, GSAP, TradingView, Privy
                <strong>Backend</strong>
                Node, Express, PostgreSQL, WebSocket, Redis, Telegram bot
                <strong>On-chain</strong>
                Solidity 0.8.24, Foundry, OpenZeppelin (UUPS upgradeable,
                ReentrancyGuard, Pausable)
                <strong>Infra</strong>
                Cloudflare Pages, Railway, GitHub Actions
                <strong>Owned</strong>
                Everything — concept, brand, UI, API, database, contracts,
                deploy, launch
              </div>
            </div>
          </article>
        </section>

        {/* ===================== SERVICES ===================== */}
        <section className="services-block">
          <h2 className="block-h">
            From the first sketch of brand to the last line of production code.
          </h2>
          <ul className="services-list">
            {services.map((service) => (
              <li key={service}>
                <span className="check">
                  <CheckIcon />
                </span>
                {service}
              </li>
            ))}
          </ul>
        </section>

        {/* ===================== PRICING ===================== */}
        <section className="pricing-block">
          <h2 className="block-h">Three ways to work together.</h2>
          <p className="block-sub">
            Start small with a one-week trial, take the full product from brand
            to launch, or design a custom engagement.
          </p>

          <div className="pricing-grid">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`pricing-card${tier.mostPopular ? " most-popular" : ""}`}
              >
                {tier.mostPopular && (
                  <span className="most-popular-badge">Most Popular</span>
                )}
                <p className="pricing-tier-name">{tier.name}</p>
                <p className="pricing-price">{tier.price}</p>
                <p className="pricing-desc">{tier.desc}</p>
                <ul className="pricing-features">
                  {tier.features.map((feature) => (
                    <li key={feature}>
                      <CheckMiniIcon />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="pricing-cta">
                  <a
                    className={
                      tier.cta.variant === "primary"
                        ? "btn-primary"
                        : "btn-secondary"
                    }
                    href={tier.cta.href}
                    style={
                      tier.mostPopular
                        ? {
                            background: "var(--on-ink)",
                            color: "var(--ink)",
                            width: "100%",
                            justifyContent: "center",
                          }
                        : { width: "100%", justifyContent: "center" }
                    }
                  >
                    {tier.cta.label}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section className="faq-block">
          <div>
            <h2 className="faq-h">Questions, answered.</h2>
            <p className="faq-sub">
              A few things people commonly ask before getting started. If you
              have something else — just reach out.
            </p>
          </div>

          <ul className="faq-list">
            {faqs.map((faq) => (
              <li className="faq-item" key={faq.q}>
                <details>
                  <summary>{faq.q}</summary>
                  <p className="answer">{faq.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </section>

        {/* ===================== FOOTER CTA ===================== */}
        <section className="footer-cta-block">
          <h2 className="footer-cta-h">Let’s build something good.</h2>
          <p className="footer-cta-sub">
            Available for new engagements. Send a note, book a 20‑minute call, or
            message on WhatsApp — whatever’s easiest.
          </p>

          <div className="footer-cta-meta">
            <div className="footer-cta-ctas">
              <a className="btn-primary" href={contact.whatsappBook}>
                <CalendarIcon />
                Book a meeting
              </a>
              <a className="btn-secondary" href={contact.whatsapp}>
                <WhatsAppIcon />
                Message on WhatsApp
              </a>
            </div>
            <div className="footer-meta-info">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <br />
              {contact.phoneCall} (call)
              <br />
              {contact.phoneWhatsApp} (WhatsApp)
              <br />
              <a href={contact.github}>{contact.githubLabel}</a>
              <br />
              {contact.location}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
