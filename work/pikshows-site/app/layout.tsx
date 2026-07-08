import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pikshows.com"),
  title: {
    default: "PikaShow APK Download Latest v94 for Android 2026",
    template: "%s | PikShows"
  },
  description:
    "Download PikaShow APK latest v94 for Android 2026 with app details, real screenshots, safe install steps, features, alternatives, FAQs, and update notes.",
  keywords: [
    "pikashow",
    "pikashow apk",
    "pikashow apk download",
    "pikashow app",
    "pika show apk",
    "download pikashow",
    "pikashow latest version",
    "pikashow for android",
    "pikashow apk latest v94",
    "pikashow apk updated 2026"
  ],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg"
  },
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    title: "PikaShow APK Download Latest v94 for Android 2026",
    description:
      "Clean, mobile-friendly PikaShow APK guide with app images, safe install steps, features, alternatives, FAQs, and update notes.",
    url: "https://pikshows.com",
    siteName: "PikShows",
    images: [
      {
        url: "/og-pikshows.svg",
        width: 1200,
        height: 630,
        alt: "PikaShow APK download page"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "PikaShow APK Download Latest v94 for Android 2026",
    description:
      "Safe install guide, app details, features, screenshots, safety notes, and FAQs for PikaShow APK."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a className="site-logo" href="/" aria-label="PikShows home">
            <img
              src="https://pikashowapks.com.in/wp-content/uploads/2025/11/PikaShow-APK.webp"
              alt="PikaShow APK logo"
            />
            <span>PIKASHOW</span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="/">Pikashow</a>
            <a href="/download">Download</a>
            <a href="/privacy-policy">Privacy</a>
            <a href="/contact-us">Contact</a>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <div>
            <strong>PikShows</strong>
            <p>Informational APK guide built for clarity, safety, and mobile users.</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href="/download">Download</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-and-conditions">Terms</a>
            <a href="/disclaimer">Disclaimer</a>
            <a href="/contact-us">Contact</a>
          </nav>
        </footer>
      </body>
    </html>
  );
}
