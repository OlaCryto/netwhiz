import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olayinka Aransiola Nifemi — Portfolio",
  description:
    "A solo product, brand, and engineering studio for clients who care about quality.",
  authors: [{ name: "Olayinka Aransiola Nifemi" }],
  openGraph: {
    title: "Olayinka Aransiola Nifemi — Portfolio",
    description:
      "A solo product, brand, and engineering studio for clients who care about quality.",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: noFlashThemeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
