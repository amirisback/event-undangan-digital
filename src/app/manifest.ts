import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Temu Karya Kreatif 2027",
    short_name: "TKK 2027",
    description:
      "Festival & Workshop Desain, Teknologi & UMKM Lokal di Jakarta — Undangan Digital, Rundown, RSVP & E-Ticket.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaff",
    theme_color: "#4338ca",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-192x192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icon-512x512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
