import type { Metadata } from "next";
import { Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "KanoonDesk — Your Personal Indian Legal Desk",
  description:
    "Plain-English Indian statutory intelligence, contract simplification, dispute roadmaps, and legal demand drafting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#182D4F]/15 selection:text-[#141923]">
        <div className="parchment-shell">
          <div className="parchment-grid" aria-hidden="true" />
          <div className="legal-bg-translucent" aria-hidden="true" />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}
