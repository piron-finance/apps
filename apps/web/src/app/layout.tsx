import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// The app's two faces, so the site and the app read as one product.
const inter = Inter({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });
// Long-form article reading on the blog.
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Piron Finance — Fixed income, onchain",
  description:
    "Tokenized treasuries, fixed-rate deposits and individual credit deals, with the rate, lock-up, fees and exit terms shown before you deposit.",
};

export const viewport: Viewport = {
  themeColor: "#f9f7f4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${mono.variable} ${serif.variable} min-h-screen overflow-x-hidden`}
      >
        <main>{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
