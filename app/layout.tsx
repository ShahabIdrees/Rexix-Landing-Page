import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  DM_Sans,
  Instrument_Serif,
  Noto_Sans_Arabic,
} from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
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

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-urdu",
});

export const metadata: Metadata = {
  title: "Vouch — Real reviews from people who actually bought it",
  description:
    "Vouch is a social app for honest, photo-backed product reviews. See what a product is really like before you buy. Available in English and Urdu.",
  openGraph: {
    title: "Vouch — Real reviews from people who actually bought it",
    description:
      "Honest, photo-backed product reviews from real owners. Join the Vouch beta.",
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
      suppressHydrationWarning
      className={`${displayFont.variable} ${dmSans.variable} ${instrumentSerif.variable} ${notoArabic.variable} bg-bg`}
    >
      <body className="min-h-dvh overflow-x-hidden bg-bg font-[family-name:var(--font-body)] text-text antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("vouch-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t;var l=localStorage.getItem("vouch-lang");document.documentElement.dataset.lang=l==="ur"?"ur":"en";document.documentElement.lang=document.documentElement.dataset.lang;document.documentElement.dir=l==="ur"?"rtl":"ltr"}catch(e){document.documentElement.dataset.theme="dark";document.documentElement.dataset.lang="en";document.documentElement.dir="ltr"}})()`,
          }}
        />
        <ThemeProvider>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
