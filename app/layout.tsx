import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";
import ViewToggle from "@/components/ViewToggle";
import Dock from "@/components/Dock";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

const TITLE = "netwhiz | Product, Brand & Engineering Studio";
const DESCRIPTION =
  "A solo product, brand & engineering studio for clients who care about quality. From brand to launch, design to production code.";
const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "netwhiz, a solo product, brand & engineering studio",
  type: "image/png",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://netwhiz.work"),
  title: {
    default: TITLE,
    template: "%s · netwhiz",
  },
  description: DESCRIPTION,
  applicationName: "netwhiz",
  authors: [{ name: "Olayinka Aransiola Nifemi", url: "https://netwhiz.work" }],
  creator: "Olayinka Aransiola Nifemi",
  publisher: "netwhiz",
  keywords: [
    "netwhiz",
    "Olayinka Aransiola Nifemi",
    "product design",
    "brand identity",
    "design systems",
    "full-stack engineering",
    "mobile app design",
    "web apps",
    "design studio",
    "Nigeria",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    url: "https://netwhiz.work",
    siteName: "netwhiz",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@0xCarterOnChain",
    creator: "@0xCarterOnChain",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#C2CABB" },
    { media: "(prefers-color-scheme: dark)", color: "#0F120E" },
  ],
};

// Structured data — describes the site + person for search engines.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://netwhiz.work/#website",
      url: "https://netwhiz.work",
      name: "netwhiz",
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": "https://netwhiz.work/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://netwhiz.work/#person",
      name: "Olayinka Aransiola Nifemi",
      alternateName: "netwhiz",
      url: "https://netwhiz.work",
      image: "https://netwhiz.work/og.png",
      jobTitle: "Product, brand & engineering (solo studio)",
      sameAs: ["https://x.com/0xCarterOnChain", "https://github.com/OlaCryto"],
      knowsAbout: [
        "Product design",
        "Brand identity & design systems",
        "Full-stack engineering",
        "Mobile app design & development",
        "Real-time backends & APIs",
        "Smart contracts",
      ],
    },
  ],
};

// Runs before paint so the saved theme + view are applied with no flash.
const noFlashScript = `
(function() {
  try {
    var s = localStorage.getItem('theme');
    var d = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', s || (d ? 'dark' : 'light'));
    document.documentElement.setAttribute('data-view', localStorage.getItem('view') || 'split');
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${geistMono.variable}`}
      data-view="split"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="site-controls">
          <ViewToggle />
          <ThemeToggle />
        </div>
        {children}
        <Dock />
      </body>
    </html>
  );
}
