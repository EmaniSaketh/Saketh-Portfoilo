import type { Metadata, Viewport } from "next";
import { Big_Shoulders, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/content/films";

const display = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

/** TODO(you): swap for the real domain once it's live. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sakethfilms.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.brand.name} — Video editor, videographer & digital marketer`,
    template: `%s — ${site.brand.name}`,
  },
  description:
    "Freelance video shoots, editing, digital marketing and social content from Hyderabad. Event films, brand stories and reels, shot and edited end to end.",
  keywords: [
    "SakethFilms",
    "Saketh",
    "video editor",
    "freelance video editor",
    "videographer",
    "video shoots Hyderabad",
    "digital marketing",
    "Hyderabad video editor",
    "video editing portfolio",
    "event films",
    "brand films",
    "reels editor",
    "social media content",
  ],
  authors: [{ name: site.brand.name, url: SITE_URL }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${site.brand.name} — Video editor, videographer & digital marketer`,
    description:
      "Cut to the good part. Video shoots, editing, digital marketing and social content from Hyderabad.",
    siteName: site.brand.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand.name} — Video editor, videographer & digital marketer`,
    description:
      "Cut to the good part. Shoots, editing, digital marketing and social content.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="grain flex min-h-full flex-col bg-bg text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:border focus:border-line focus:bg-panel focus:px-4 focus:py-2 focus:font-mono focus:text-xs"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
