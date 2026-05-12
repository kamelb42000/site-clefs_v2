import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CLEFS — Ensemble pour un quotidien plus solidaire et durable",
  description:
    "CLEFS accompagne les particuliers et professionnels dans les besoins du quotidien tout en favorisant la réutilisation, l'entraide locale et l'économie circulaire.",
  keywords: [
    "économie circulaire",
    "solidarité",
    "débarras",
    "déménagement",
    "nettoyage",
    "CLEFS",
    "association",
    "entraide",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full" style={{ backgroundColor: "#FAF8F4" }}>
        {children}
      </body>
    </html>
  );
}
