import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Self-hosted by Next at build time — no external request, no layout shift.
// Exposed as the CSS variable that globals.css reads via --font.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Olayinka Aransiola Nifemi — Portfolio",
  description:
    "A solo product, brand, and engineering studio for clients who care about quality.",
  authors: [{ name: "Olayinka Aransiola Nifemi" }],
  metadataBase: new URL("https://netwhiz.work"),
  openGraph: {
    title: "Olayinka Aransiola Nifemi — Portfolio",
    description:
      "A solo product, brand, and engineering studio for clients who care about quality.",
    url: "https://netwhiz.work",
    type: "website",
  },
};

// Runs before paint so the saved theme is applied with no flash of the wrong mode.
const noFlashThemeScript = `
(function() {
  try {
    var s = localStorage.getItem('theme');
    var d = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', s || (d ? 'dark' : 'light'));
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashThemeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
