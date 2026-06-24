import type { Metadata } from "next";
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
