import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://saladita-accommodation.vercel.app"),
  title: "Saladita Surf Clinic — Accommodation",
  description: "Your home for the Saladita Surf Clinics, Nov 16–26 and Dec 1–11, 2027. A modern villa by the best longboard wave in Mexico — only four guest rooms.",
  openGraph: {
    title: "Saladita Surf Clinics — Nov 16–26 and Dec 1–11, 2027",
    description: "A modern villa by the best longboard wave in Mexico. Only four guest rooms.",
    images: ["/images/pool-aerial.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Heebo:wght@300;400;500&family=Frank+Ruhl+Libre:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
