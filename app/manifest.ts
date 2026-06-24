import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "netwhiz — Product, Brand & Engineering Studio",
    short_name: "netwhiz",
    description:
      "A solo product, brand & engineering studio for clients who care about quality.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f120e",
    theme_color: "#0f120e",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
