import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saladita Surf Clinic — Accommodation",
  description: "Your home for the Saladita Surf Clinic, January 5–15. A modern villa by the best longboard wave in Mexico.",
  openGraph: {
    title: "Saladita Surf Clinic — Accommodation",
    description: "Your home for the Saladita Surf Clinic, January 5–15.",
    images: ["/images/pool-aerial.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
