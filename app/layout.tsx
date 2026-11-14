import type { Metadata } from "next";
import { Syne, DM_Sans, Instrument_Serif } from "next/font/google";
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

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Vouch — Honest product reviews, finally",
  description:
    "Vouch is the consumer review platform where real experiences cut through marketing noise. Join the beta.",
  icons: {
    icon: "/vouch-mark-dark.png",
  },
  openGraph: {
    title: "Vouch — Honest product reviews, finally",
    description:
      "Discover products through real consumer reviews. Join the Vouch beta.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-dvh overflow-x-hidden bg-bg font-[family-name:var(--font-body)] text-text antialiased">
        {children}
      </body>
    </html>
  );
}
