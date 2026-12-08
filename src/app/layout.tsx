import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { PersonJsonLd } from "@/components/seo/person-json-ld";
import { getHomepageSeoState } from "@/lib/seo";
import { site } from "@/config/site";
import "./globals.css";

const seo = getHomepageSeoState();

export const metadata: Metadata = {
  applicationName: site.brand,
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  title: {
    default: "Hephie Creatives | Hephzibah Uzorndu, Brand Identity Designer in Lagos",
    template: "%s | " + site.brand,
  },
  description:
    "Hephzibah Uzorndu (Hephie Creatives) is a brand identity and graphic designer in Lagos, Nigeria, creating logos, visual identities and social media designs.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: site.brand,
    title: "Hephie Creatives | Hephzibah Uzorndu, Brand Identity Designer in Lagos",
    description: site.tagline,
  },
  twitter: {
    card: "summary",
    title: "Hephie Creatives | Hephzibah Uzorndu, Brand Identity Designer in Lagos",
    description: site.tagline,
  },
  robots: seo.indexable
    ? { index: true, follow: true, noimageindex: true }
    : { index: false, follow: false, nocache: true },
  ...(seo.url
    ? {
        metadataBase: seo.url,
        alternates: { canonical: "/" },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" content="#100b18" />
        <meta name="darkreader-lock" content="" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=Manrope:wght@400..700&display=swap"
        />
      </head>
      <body className="font-sans antialiased">
        <PersonJsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
