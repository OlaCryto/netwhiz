// ============================================================
// Site content — single source of truth for the repeated
// sections (services, pricing, FAQ) and shared contact links.
// Edit copy here; the components in app/page.tsx render it.
// ============================================================

export const contact = {
  bookCall: "https://cal.com/netwhiz",
  email: "netwhizbusiness@gmail.com",
  // Opens Gmail compose with the recipient prefilled
  mailCompose:
    "https://mail.google.com/mail/u/0/?to=netwhizbusiness@gmail.com&fs=1&tf=cm",
  x: "https://x.com/0xCarterOnChain",
  xLabel: "@0xCarterOnChain",
  github: "https://github.com/OlaCryto",
  githubLabel: "github.com/OlaCryto",
  phoneCall: "+234 915 877 1012",
  location: "Available worldwide",
} as const;

// Gmail compose deep-link, optionally with a prefilled subject.
export const mailComposeUrl = (subject?: string) =>
  `https://mail.google.com/mail/u/0/?to=${contact.email}${
    subject ? `&su=${encodeURIComponent(subject)}` : ""
  }&fs=1&tf=cm`;

export const services: string[] = [
  "Brand identity & design systems",
  "Mobile app design & development",
  "Web apps & landing pages",
  "UI/UX research & design",
  "Full-stack engineering",
  "Real-time backends & APIs",
  "Complex systems & smart contracts",
  "Product launch & go-to-market",
];

export interface PricingTier {
  name: string;
  price: string;
  desc: string;
  features: string[];
  mostPopular?: boolean;
  cta: { label: string; href: string; variant: "primary" | "secondary" };
}

export const pricingTiers: PricingTier[] = [
  {
    name: "1-Week Trial",
    price: "Quick start",
    desc: "A small focused deliverable, fast turnaround. The lowest-commitment way to see how we’d work together.",
    features: [
      "One focused deliverable",
      "Daily updates",
      "Direct chat & email access",
      "No long commitment",
    ],
    cta: {
      label: "Start the trial",
      href: mailComposeUrl("1-week trial"),
      variant: "secondary",
    },
  },
  {
    name: "Design + Build",
    price: "Full product",
    desc: "Brand to public launch, the complete engagement. Best for new customer-facing products and multi-surface platforms.",
    mostPopular: true,
    features: [
      "Brand identity refresh",
      "Customer mobile app & web",
      "Staff dashboard",
      "Launch & handover",
      "Direct messaging access",
      "30 days post-launch support",
    ],
    cta: {
      label: "Start a project",
      href: contact.bookCall,
      variant: "primary",
    },
  },
  {
    name: "Custom Scope",
    price: "Bespoke",
    desc: "For multi-month engagements with custom scope and embedded delivery.",
    features: [
      "Bespoke scope & pricing",
      "Phased delivery",
      "Senior engineering + design",
      "Embedded with your team",
    ],
    cta: {
      label: "Book a call",
      href: mailComposeUrl("Custom scope engagement"),
      variant: "secondary",
    },
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: "How do we work together?",
    a: "We start with a 20‑minute call to align on what you need. If it’s a fit, I send a one‑page proposal with timeline and pricing. We agree, sign a simple contract, and start with a paid week‑one milestone so we both know what working together feels like before the bigger commitment.",
  },
  {
    q: "What’s a typical timeline?",
    a: "A brand refresh plus a small mobile app is 4 to 6 weeks. A full multi‑surface product (customer app, staff dashboard, rider dispatch) is 8 to 12 weeks. I send progress updates daily and a small working demo each week.",
  },
  {
    q: "Can you do design only or development only?",
    a: "Yes. Most clients want both because that’s where the speed comes from: one person designs and codes without losing fidelity between the two. But I’ll happily split if you already have a designer or an engineering team.",
  },
  {
    q: "Where are you based?",
    a: "I’m based in Nigeria and work remotely with clients anywhere in the world. For local clients I’m happy to meet in person to kick off.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Bug fixes and minor improvements are included for 30 days after launch in the Design + Build package. Longer‑term support is available on a monthly retainer, billed at a flat rate so you always know the cost.",
  },
  {
    q: "How do payments work?",
    a: "Local Naira transfer for clients in Nigeria, or international payment rails for everyone else. For fixed‑scope work it’s 50% upfront and the balance on delivery; for longer engagements we set monthly milestones.",
  },
];
