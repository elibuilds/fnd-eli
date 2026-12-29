import type { Metadata, Viewport } from "next";
import { Anton, Geist, Geist_Mono } from "next/font/google";
import { ReelStrip } from "@/components/reel-strip";
import { profile, site } from "@/content/profile";
import { introGateScript } from "@/lib/intro";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${profile.name} · ${profile.role}`,
    template: `%s · ${site.name}`,
  },
  description: profile.tagline,
  applicationName: site.name,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${profile.name} · ${profile.role}`,
    description: profile.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGateScript }} />
      </head>
      <body className="min-h-dvh">
        {children}
        <ReelStrip />
        <div aria-hidden className="vignette" />
        <div aria-hidden className="film-grain" />
      </body>
    </html>
  );
}
