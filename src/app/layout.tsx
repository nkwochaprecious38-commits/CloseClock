import type { Metadata } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const display = Newsreader({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "CloseClock | The Close Platform for Finance Teams", template: "%s | CloseClock" },
  description: "Close management, flux analysis, cash matching and revenue recognition in one auditable workspace for modern accounting teams.",
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: { title: "CloseClock", description: "The close platform for finance teams.", images: ["/logo.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
