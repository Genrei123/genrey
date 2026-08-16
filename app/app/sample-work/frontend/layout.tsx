import type React from "react";
import { Fraunces, Work_Sans } from "next/font/google";

// Scoped to this route only, so the storefront demo reads as a visually
// separate product from the rest of the portfolio (which uses Inter).
const fraunces = Fraunces({
  variable: "--font-store-display",
  subsets: ["latin"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-store-body",
  subsets: ["latin"],
  display: "swap",
});

export default function SampleWorkFrontendLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${fraunces.variable} ${workSans.variable}`}>{children}</div>;
}
