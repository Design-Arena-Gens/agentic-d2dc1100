import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dinim3ak · VTC collaboratif en Algérie",
  description:
    "Dinim3ak est la plateforme VTC pensée pour les villes algériennes : négociation transparente, chauffeurs vérifiés et support 24/7.",
  keywords: [
    "Dinim3ak",
    "VTC Algérie",
    "Transport collaboratif",
    "Chauffeur privé",
    "InDrive Algérie alternative",
  ],
  openGraph: {
    title: "Dinim3ak · Votre VTC collaboratif en Algérie",
    description:
      "Réservez un trajet transparent et sécurisé avec Dinim3ak. Prix négociés, chauffeurs locaux vérifiés, paiement flexible.",
    url: "https://agentic-d2dc1100.vercel.app",
    siteName: "Dinim3ak",
    locale: "fr_DZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinim3ak · Votre VTC collaboratif en Algérie",
    description:
      "Des trajets négociés, des chauffeurs vérifiés et un support 24/7 pour accompagner vos déplacements.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white text-slate-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
