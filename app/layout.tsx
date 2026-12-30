import { BottomNav } from "@/components/landing/bottom-nav";
import { BackToTop } from "@/components/shared/back-to-top";
import { FrameGutters } from "@/components/shared/frame-gutters";
import { FunArcadeModal } from "@/components/shared/fun-arcade-modal";
import { KonamiStickers } from "@/components/shared/konami-stickers";
import { MotionProvider } from "@/components/shared/motion-provider";
import { MusicProvider } from "@/components/shared/music-provider";
import { OnekoCat } from "@/components/shared/oneko";
import { SiteHeader } from "@/components/shared/site-header";
import { SmoothScroll } from "@/components/shared/smooth-scroll";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { heroConfig } from "@/config/hero";
import { siteConfig } from "@/config/site";
import { socialsConfig } from "@/config/socials";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#141414" },
  ],
};

const DmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.meta.url),
  title: {
    default: siteConfig.meta.title,
    template: siteConfig.meta.titleTemplate,
  },
  description: siteConfig.meta.description,
  keywords: siteConfig.meta.keywords,
  authors: siteConfig.meta.authors,
  creator: siteConfig.meta.creator,
  publisher: siteConfig.meta.publisher,
  classification: siteConfig.meta.classification,
  category: siteConfig.meta.category,
  alternates: {
    canonical: siteConfig.meta.url,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.meta.locale,
    url: siteConfig.meta.url,
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    siteName: siteConfig.meta.shortTitle,
    images: [
      {
        url: siteConfig.meta.ogImage.url,
        width: siteConfig.meta.ogImage.width,
        height: siteConfig.meta.ogImage.height,
        alt: siteConfig.meta.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    creator: siteConfig.meta.twitterCreator,
    images: [siteConfig.meta.ogImage.url],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: siteConfig.meta.googleVerification || undefined,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.meta.url}/#website`,
      url: siteConfig.meta.url,
      name: siteConfig.meta.title,
      description: siteConfig.meta.description,
      publisher: {
        "@id": `${siteConfig.meta.url}/#person`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.meta.url}/#person`,
      name: siteConfig.personal.fullName,
      alternateName: ["SwapnilMk", "@Swapy_mk"],
      url: siteConfig.meta.url,
      jobTitle: "Full Stack Developer",
      description: heroConfig.description,
      email: "mailto:info@iamswapnil.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      worksFor: {
        "@type": "Organization",
        name: "Mytek Innovations Pvt Ltd",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Pillai HOC College, Rasayani",
      },
      knowsAbout: [
        "Next.js",
        "TypeScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "PostgreSQL",
        "Prisma",
        "Tailwind CSS",
        "AWS",
        "Docker",
      ],
      sameAs: [
        ...socialsConfig.flatMap((profile) =>
          profile.enabled !== false &&
          profile.action === "external" &&
          profile.href
            ? [profile.href]
            : [],
        ),
      ],
      image: `${siteConfig.meta.url}${siteConfig.personal.avatar.src}`,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        "bg-background font-sans",
        DmSans.variable,
        instrumentSerif.variable,
      )}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs.txt"
          href="/llms.txt"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={`${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <noscript>
          <style>{`.no-js-visible { opacity: 1 !important; transform: none !important; filter: none !important; stroke-dashoffset: 0 !important; stroke-dasharray: none !important; }`}</style>
        </noscript>
        <ThemeProvider>
          <MotionProvider>
            <SmoothScroll />
            <TooltipProvider>
              <MusicProvider>
                <div data-site-chrome="" className="contents">
                  <SiteHeader />
                  <FrameGutters />
                </div>
                <div
                  data-site-frame=""
                  className="relative mx-auto w-full max-w-[var(--frame-max-w)]"
                >
                  <div
                    data-site-surface=""
                    className="bg-muted/20 relative w-full border-x"
                  >
                    {children}
                  </div>
                  <div data-site-chrome="" className="contents">
                    <BottomNav />
                    <BackToTop />
                  </div>
                </div>
                <OnekoCat />
                <KonamiStickers />
                <FunArcadeModal />
              </MusicProvider>
            </TooltipProvider>
          </MotionProvider>
        </ThemeProvider>
        <Analytics />
        {process.env.NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
