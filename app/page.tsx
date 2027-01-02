import Image from "next/image";
import LogoMark from "@/components/LogoMark";
import WorkList from "@/components/WorkList";
import {
  CalendarIcon,
  CheckIcon,
  CheckMiniIcon,
  MailIcon,
} from "@/components/icons";
import { contact, faqs, pricingTiers, services } from "@/lib/content";

export default function Home() {
  return (
    <div className="layout">
      <aside className="bio">
        <a className="brand" href="/" aria-label="netwhiz home">
          <LogoMark className="brand-mark" />
        </a>
        {/* ===================== HERO / IDENTITY ===================== */}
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
            Available for work
          </span>
          <h1 className="hero-headline">
            A solo product, brand, and engineering studio{" "}
            <span className="accent">for clients who care about quality.</span>
          </h1>
          <p className="hero-sub">
            I design and build complete digital products, brand, interface,
            frontend, backend, and launch. Solo, focused, and fast.
          </p>
          <div className="hero-ctas">
            <a
              className="btn-primary"
              href={contact.bookCall}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarIcon />
              Book a call
            </a>
            <a
              className="btn-secondary"
              href={contact.mailCompose}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MailIcon />
              Email
            </a>
          </div>
        </header>

        {/* Lists shown in the split left panel (what I do, work, contact) */}
        <div className="bio-extra">
          <section className="bio-list">
            <h2 className="bio-list-h">What I do</h2>
            <ul>
              {services.map((s) => (
                <li className="bio-row" key={s}>
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <WorkList />

          <div className="bio-contact">
            <a
              href={contact.mailCompose}
              target="_blank"
              rel="noopener noreferrer"
            >
              {contact.email}
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              {contact.githubLabel}
            </a>
            <a href={contact.x} target="_blank" rel="noopener noreferrer" style={{ fontFeatureSettings: '"calt" 0' }}>
              {contact.xLabel}
            </a>
            <span>{contact.location}</span>
          </div>
        </div>
      </aside>

      <div className="work">
        {/* ===================== SHOWCASE ===================== */}
        <section className="showcase">
          <div className="showcase-section-h">
            <h2>Selected Work</h2>
            <span className="count">08 projects</span>
          </div>

          {/* Favour Hair Luxe */}
          <article className="showcase-item" id="favourhairluxe">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Brand · Online Shop</span>
              <span className="showcase-meta-right">
                Solo Designer &amp; Developer · Live 2027
              </span>
            </div>
            <h2 className="showcase-title">Favour Hair Luxe</h2>
            <p className="showcase-tagline">
              A new brand and online shop for a wig maker in Ekiti who ships
              across Nigeria and worldwide.
            </p>

            <div
              className="showcase-cover"
              style={{ background: "#DDBFAE", padding: "var(--s-6)" }}
            >
              <Image
                src="/assets/favourhairluxe/home.webp"
                alt="Favour Hair Luxe home page with the words Luxury for less"
                width={1800}
                height={1125}
                priority
                style={{
                  borderRadius: "var(--r-md)",
                  boxShadow: "0 24px 64px -16px rgba(0,0,0,0.5)",
                  maxHeight: "620px",
                  width: "min(100%, 992px)",
                  height: "auto",
                }}
              />
            </div>

            <div className="showcase-grid two">
              <Image
                src="/assets/favourhairluxe/shop.webp"
                alt="All wigs with photos, videos and prices"
                width={1800}
                height={1125}
              />
              <Image
                src="/assets/favourhairluxe/admin.webp"
                alt="Admin dashboard with revenue and orders"
                width={1800}
                height={1125}
              />
            </div>

            <div className="showcase-grid four">
              <Image
                src="/assets/favourhairluxe/phone-home.webp"
                alt="Home page on a phone"
                width={780}
                height={1688}
              />
              <Image
                src="/assets/favourhairluxe/phone-shop.webp"
                alt="Wigs on a phone"
                width={780}
                height={1688}
              />
              <Image
                src="/assets/favourhairluxe/phone-wig.webp"
                alt="Curly wig page on a phone"
                width={780}
                height={1688}
              />
              <Image
                src="/assets/favourhairluxe/phone-bag.webp"
                alt="Bag and order form on a phone"
                width={780}
                height={1688}
              />
            </div>

            <div className="showcase-body">
              <div>
                <p>
                  Every wig is made to order. I designed the logo, where the F
                  is a woman with her hair blowing over the name, and built a
                  shop that shows each wig in real photos and videos. Shoppers
                  pick a length, fill their bag, and the order opens in
                  WhatsApp, ready to send.
                </p>
                <p>
                  Behind it is an admin made for a phone. She adds wigs and
                  videos, runs sales, follows orders and revenue, and changes
                  the words and pictures on the site without a developer. The
                  dashboard here shows sample orders.{" "}
                  <a
                    href="https://favourhairluxe.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontWeight: 600,
                      borderBottom: "1px solid var(--ink)",
                      color: "var(--ink)",
                    }}
                  >
                    Visit favourhairluxe.com →
                  </a>
                </p>
              </div>
              <div className="showcase-stack">
                <strong>Pages</strong>
                Home, shop, wig pages, custom wigs, revamps, bag, admin panel
                <strong>Stack</strong>
                Next.js, TypeScript, Cloudflare Workers, D1, R2
                <strong>Owned</strong>
                Everything: logo, design, shop, admin, database, launch
              </div>
            </div>
          </article>

          {/* ZEST */}
          <article className="showcase-item" id="zest">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Product · Full-Stack</span>
              <span className="showcase-meta-right">
                Founder &amp; Builder · Launching soon
              </span>
            </div>
            <h2 className="showcase-title">ZEST</h2>
            <p className="showcase-tagline">
              Food delivery for FUOYE Ikole. One app for students, kitchens,
              and riders.
            </p>

            <div
              className="showcase-cover"
              style={{ background: "#F85A05", padding: "var(--s-6)" }}
            >
              <Image
                src="/assets/zest/website.webp"
                alt="ZEST website: order food from kitchens around Ikole"
                width={1800}
                height={1125}
                style={{
                  borderRadius: "var(--r-md)",
                  boxShadow: "0 24px 64px -16px rgba(0,0,0,0.5)",
                  maxHeight: "620px",
                  width: "min(100%, 992px)",
                  height: "auto",
                }}
              />
            </div>

            <div className="showcase-grid four">
              <Image
                src="/assets/zest/home.webp"
                alt="ZEST home screen with dishes and kitchens"
                width={780}
                height={1688}
              />
              <Image
                src="/assets/zest/on-the-way.webp"
                alt="Student following a rider on the map"
                width={780}
                height={1688}
              />
              <Image
                src="/assets/zest/kitchen-orders.webp"
                alt="Kitchen dashboard with a new order to accept"
                width={780}
                height={1688}
              />
              <Image
                src="/assets/zest/rider.webp"
                alt="Rider asking the student for the delivery code"
                width={780}
                height={1688}
              />
            </div>

            <div className="showcase-body">
              <div>
                <p>
                  Students find a kitchen, order, pay online, and follow their
                  rider on a map. Kitchens accept orders and run their menu from
                  their own dashboard. Riders get the pickup, the route, and the
                  handover on one screen.
                </p>
                <p>
                  It is built to run as a real business: delivery priced by road
                  distance, handovers confirmed with a code, and kitchens and
                  riders withdrawing their own earnings. The app is built and
                  getting ready to open, so the screens here show sample
                  kitchens and orders.{" "}
                  <a
                    href="https://getzest.ng"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontWeight: 600,
                      borderBottom: "1px solid var(--ink)",
                      color: "var(--ink)",
                    }}
                  >
                    Visit getzest.ng →
                  </a>
                </p>
              </div>
              <div className="showcase-stack">
                <strong>Apps</strong>
                Student app, kitchen dashboard, rider app, admin panel
                <strong>Stack</strong>
                React Native (Expo), TypeScript, Supabase, Cloudflare Workers,
                MapLibre
                <strong>Owned</strong>
                Everything: concept, brand, UI, app, database, payments, maps
              </div>
            </div>
          </article>

          {/* Vision On Ice */}
          <article className="showcase-item" id="visiononice">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Client Work · Full-Stack</span>
              <span className="showcase-meta-right">
                Solo Designer &amp; Developer · Live 2026
              </span>
            </div>
            <h2 className="showcase-title">Vision On Ice</h2>
            <p className="showcase-tagline">
              A website and registration system for a figure skating camp
              business in the Netherlands.
            </p>

            <div
              className="showcase-cover"
              style={{ background: "#DDE3E6", padding: "var(--s-6)" }}
            >
              <Image
                src="/assets/visiononice/home.webp"
                alt="Vision On Ice home page with full-screen skating video"
                width={1800}
                height={1125}
                style={{
                  borderRadius: "var(--r-md)",
                  boxShadow: "0 24px 64px -16px rgba(0,0,0,0.5)",
                  maxHeight: "620px",
                  width: "min(100%, 992px)",
                  height: "auto",
                }}
              />
            </div>

            <div className="showcase-grid two">
              <Image
                src="/assets/visiononice/camps.webp"
                alt="Camps and academy programmes with dates and prices"
                width={1800}
                height={1125}
              />
              <Image
                src="/assets/visiononice/register.webp"
                alt="Registration page for a skating bootcamp"
                width={1800}
                height={1125}
              />
            </div>

            <div className="showcase-body">
              <div>
                <p>
                  Vision On Ice runs camps, bootcamps, and a skating academy. I
                  designed and built their site from scratch, with bold type,
                  full‑screen skating video, and a clear path from choosing a
                  camp to signing up.
                </p>
                <p>
                  Skaters pick a package, choose their days, and see the price
                  update as they go. Behind it is an admin panel where the
                  client runs camps, registrations, and payments without
                  needing a developer.{" "}
                  <a
                    href="https://visiononice.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontWeight: 600,
                      borderBottom: "1px solid var(--ink)",
                      color: "var(--ink)",
                    }}
                  >
                    View live →
                  </a>
                </p>
              </div>
              <div className="showcase-stack">
                <strong>Pages</strong>
                Home, camps, academy, registration, admin panel
                <strong>Stack</strong>
                Next.js, TypeScript, MySQL, Drizzle, Tailwind, Motion
                <strong>Owned</strong>
                Design, frontend, backend, database, deployment
              </div>
            </div>
          </article>

          {/* 09 Cinema (design concept) */}
          <article className="showcase-item" id="09cinema">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Design Concept · Web</span>
              <span className="showcase-meta-right">
                Concept &amp; Build · 2026
              </span>
            </div>
            <h2 className="showcase-title">09 Cinema</h2>
            <p className="showcase-tagline">
              A website design for 09 Cinema in Ado‑Ekiti. Pick a film, choose
              your seats, add snacks, and get your ticket.
            </p>

            <div
              className="showcase-cover"
              style={{ background: "#1A0E0D", padding: "var(--s-6)" }}
            >
              <Image
                src="/assets/09cinema/home.webp"
                alt="09 Cinema concept, home page with the film The Four"
                width={1800}
                height={1125}
                style={{
                  borderRadius: "var(--r-md)",
                  boxShadow: "0 24px 64px -16px rgba(0,0,0,0.5)",
                  maxHeight: "620px",
                  width: "min(100%, 992px)",
                  height: "auto",
                }}
              />
            </div>

            <div className="showcase-grid two">
              <Image
                src="/assets/09cinema/seats.webp"
                alt="Choosing seats on the seat map"
                width={1800}
                height={1125}
              />
              <Image
                src="/assets/09cinema/snacks.webp"
                alt="Adding popcorn and drinks before paying"
                width={1800}
                height={1125}
              />
            </div>

            <div className="showcase-grid four">
              <Image
                src="/assets/09cinema/phone-film.webp"
                alt="Film page on a phone"
                width={780}
                height={1688}
              />
              <Image
                src="/assets/09cinema/phone-snacks.webp"
                alt="Snacks page on a phone"
                width={780}
                height={1688}
              />
              <Image
                src="/assets/09cinema/phone-checkout.webp"
                alt="Checkout on a phone"
                width={780}
                height={1688}
              />
              <Image
                src="/assets/09cinema/phone-ticket.webp"
                alt="Ticket with a barcode on a phone"
                width={780}
                height={1688}
              />
            </div>

            <div className="showcase-body">
              <div>
                <p>
                  This is a design concept, not the cinema’s official website. It
                  answers one question: what if you could book a film at 09
                  Cinema from your phone, seat and popcorn included?
                </p>
                <p>
                  It is a working demo on phone and computer, with trailers,
                  showtimes, a seat map, snacks, checkout, and a ticket with a
                  barcode. No payment is taken, and some prices, the snack menu,
                  and the seating plan are samples.
                </p>
              </div>
              <div className="showcase-stack">
                <strong>Status</strong>
                Design concept, not an official 09 Cinema website
                <strong>Screens</strong>
                Home, film page, showtimes, seats, snacks, checkout, ticket,
                trailers
                <strong>Stack</strong>
                Next.js, TypeScript, CSS
                <strong>Design reference</strong>
                <a
                  href="https://www.behance.net/gallery/260222823/ASTRAEVE-Premium-Cinema-Booking-App-UIUX-Design"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ASTRÆVE on Behance
                </a>
              </div>
            </div>
          </article>

          {/* Cravely */}
          <article className="showcase-item" id="cravely">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Product · Mobile</span>
              <span className="showcase-meta-right">
                Solo Designer &amp; Developer · 2026
              </span>
            </div>
            <h2 className="showcase-title">Cravely</h2>
            <p className="showcase-tagline">
              A minimal food ordering experience, designed end‑to‑end, from brand to
              working prototype.
            </p>

            <div className="showcase-cover">
              <Image
                src="/assets/cravely/home.png"
                alt="Cravely home screen"
                width={445}
                height={970}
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
                  A self‑initiated exploration of how food ordering should feel:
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
          <article className="showcase-item" id="cre8">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Product · Full-Stack</span>
              <span className="showcase-meta-right">
                Founder &amp; Builder · Launched 2026
              </span>
            </div>
            <h2 className="showcase-title">Cre8</h2>
            <p className="showcase-tagline">
              A complete live platform, designed, built, and shipped solo.
              Concept to public launch.
            </p>

            <div
              className="showcase-cover"
              style={{ background: "#10120F", padding: "var(--s-6)" }}
            >
              <Image
                src="/assets/cre8/home-full.png"
                alt="Cre8 home with trending markets, leaderboard, sidebar nav"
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
                  infrastructure were all designed and shipped by one person.
                </p>
                <p>
                  What it does: bonding‑curve trading, automatic DEX graduation,
                  locked liquidity, and creator earnings paid out per trade. The
                  hard parts (real‑time price discovery, WebSocket fanout to
                  many concurrent users, on‑chain reentrancy guards, embedded
                  wallet auth) are all production code, not demo.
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
                Everything: concept, brand, UI, API, database, contracts,
                deploy, launch
              </div>
            </div>
          </article>

          {/* Evalanche */}
          <article className="showcase-item" id="evalanche">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Protocol · Open Source</span>
              <span className="showcase-meta-right">
                Builder · 2026
              </span>
            </div>
            <h2 className="showcase-title">Evalanche Economy</h2>
            <p className="showcase-tagline">
              The agent economy protocol. AI agents that discover, negotiate,
              and pay each other autonomously across 21+ EVM chains.
            </p>

            <div
              className="showcase-cover"
              style={{ background: "#000", padding: "var(--s-6)" }}
            >
              <Image
                src="/assets/evalanche/home-full.png"
                alt="Evalanche, agent economy protocol landing page"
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
                  A fork of the multi‑EVM evalanche SDK, extended into a full
                  agent‑to‑agent economy. Agents boot with a non‑custodial
                  wallet, announce capabilities to an in‑protocol service
                  registry, run a deterministic negotiate‑propose‑settle
                  protocol, and earn through payment‑gated x402 endpoints, all
                  without a human in the loop.
                </p>
                <p>
                  370 passing tests, 69 MCP tools, production marketplace API
                  on Railway, and a trust‑scoring layer that compounds across
                  settlement history so agents surface preferred counterparties
                  automatically.{" "}
                  <a
                    href="https://evalanche.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontWeight: 600,
                      borderBottom: "1px solid var(--ink)",
                      color: "var(--ink)",
                    }}
                  >
                    View live →
                  </a>
                </p>
              </div>
              <div className="showcase-stack">
                <strong>Protocol</strong>
                Service discovery, price negotiation, atomic settlement, trust
                scoring, persistent agent memory
                <strong>Stack</strong>
                TypeScript, Node.js, Avalanche, 21+ EVM chains, x402 payment
                rails, ERC‑8004 onchain identity
                <strong>Scale</strong>
                370 tests · 69 MCP tools · live marketplace API
                <strong>Owned</strong>
                Protocol design, economy layer, marketplace backend, landing
                page, SDK extensions
              </div>
            </div>
          </article>
          {/* ArenaTrade Redesign */}
          <article className="showcase-item" id="arenatrade">
            <div className="showcase-meta-row">
              <span className="showcase-tag">Design Concept · Full-Stack</span>
              <span className="showcase-meta-right">
                Solo Designer &amp; Developer · 2026
              </span>
            </div>
            <h2 className="showcase-title">ArenaTrade Redesign</h2>
            <p className="showcase-tagline">
              A full interactive concept rebuild of the ArenaTrade launchpad, with
              every page live and clickable, real API data, animations that make
              the product feel alive.
            </p>

            <div
              className="showcase-cover"
              style={{ background: "#0d0d0d", padding: "var(--s-6)" }}
            >
              <Image
                src="/assets/arenatrade/home-full.png"
                alt="ArenaTrade redesign: token launchpad home with live gainers and trending feed"
                width={2880}
                height={1560}
                sizes="(max-width: 720px) 100vw, 700px"
                style={{
                  borderRadius: "var(--r-md)",
                  boxShadow: "0 24px 64px -16px rgba(0,0,0,0.6)",
                  maxHeight: "620px",
                  width: "auto",
                  height: "auto",
                }}
              />
            </div>

            <div className="showcase-body">
              <div>
                <p>
                  A concept that answers one question: how should the ArenaTrade
                  launchpad feel if the interaction design matched the energy of
                  what trades on it? Every surface (home, memescope, launch
                  flow, token detail page) is fully built and clickable on
                  desktop and mobile, with live‑animated numbers, sliding token
                  rows, graduation bursts, and a bonding‑curve that loops so the
                  demo never goes static.
                </p>
                <p>
                  Data mirrors the real ArenaTrade API so charts, market caps,
                  and token metadata are authentic, not mocked.{" "}
                  <a
                    href="https://arenatrade-redesign.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontWeight: 600,
                      borderBottom: "1px solid var(--ink)",
                      color: "var(--ink)",
                    }}
                  >
                    View live demo →
                  </a>
                </p>
              </div>
              <div className="showcase-stack">
                <strong>Pages</strong>
                Home, Memescope, Launch Token (Easy + Pro mode), Token detail
                page (all responsive)
                <strong>Animation system</strong>
                LiveNumber digit transitions, real‑time row slide‑ins,
                graduation burst, bonding‑curve fill loop, chart pulse dot
                <strong>Stack</strong>
                Next.js, TypeScript, Fastify, Tailwind, Framer Motion,
                NumberFlow
                <strong>Owned</strong>
                Full redesign: UX architecture, visual system, frontend,
                backend data mirror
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
              A few things people commonly ask before getting started. Have something
              else in mind? Just reach out.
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
            Available for new engagements. Send a note or book a quick call, whatever’s
            easiest.
          </p>

          <div className="footer-cta-meta">
            <div className="footer-cta-ctas">
              <a
                className="btn-primary"
                href={contact.bookCall}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarIcon />
                Book a call
              </a>
              <a
                className="btn-secondary"
                href={contact.mailCompose}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MailIcon />
                Email
              </a>
            </div>
            <div className="footer-meta-info">
              <a
                href={contact.mailCompose}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.email}
              </a>
              <br />
              {contact.phoneCall} (call)
              <br />
              <a href={contact.x} target="_blank" rel="noopener noreferrer" style={{ fontFeatureSettings: '"calt" 0' }}>
                {contact.xLabel}
              </a>
              <br />
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                {contact.githubLabel}
              </a>
              <br />
              {contact.location}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
