import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rexix — Honest product reviews, finally",
  description:
    "Rexix is the consumer review platform where real experiences cut through marketing noise. Join the beta.",
  icons: {
    icon: "/rexix-mark-dark.png",
  },
  openGraph: {
    title: "Rexix — Honest product reviews, finally",
    description:
      "Discover products through real consumer reviews. Join the Rexix beta.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh overflow-x-hidden bg-bg font-[family-name:var(--font-body)] text-text antialiased">
        {children}
      </body>
    </html>
  );
}
