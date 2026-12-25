import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { CursorProvider } from "@/hooks/use-cursor";
import { CustomCursor } from "@/components/custom-cursor";
import { NoiseOverlay } from "@/components/noise-overlay";
import { LoadingScreen } from "@/components/loading-screen";
import { Navigation } from "@/components/navigation";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { FloatingEnquire } from "@/components/floating-enquire";
import { Footer } from "@/components/sections/footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bhavineshbharathan.com"),
  alternates: {
    canonical: "/",
  },
  title: "Bhavinesh Bharathan Photography | Luxury Wedding & Commercial Photography Team in Kerala",
  description:
    "Bhavinesh Bharathan and team specialize in cinematic wedding photography, pre-wedding stories, commercial campaigns, and drone cinematography in Kerala, across India, and at destinations worldwide.",
  keywords: [
    "Wedding Photographer Kerala",
    "Luxury Wedding Photography Kerala",
    "Commercial Photographer Kerala",
    "Drone Photography Kerala",
    "Model Portfolio Photographer Kerala",
    "Bhavinesh Bharathan",
    "Kerala Wedding Photography",
    "Destination Wedding Photographer India",
    "Film Photography Kerala",
  ],
  openGraph: {
    title: "Bhavinesh Bharathan Photography",
    description: "Wedding & commercial photography and filmmaking team in Kerala, across India, and worldwide.",
    url: "https://www.bhavineshbharathan.com",
    type: "website",
    locale: "en_IN",
    siteName: "Bhavinesh Bharathan Photography",
    images: [
      {
        url: "/images/client/1gSBrueeIOGPaTG6-jYQj5kTwrv8aUexr_DSC07008.jpg",
        width: 2400,
        height: 1600,
        alt: "Wedding couple in traditional Kerala attire framed by Kathakali and Mohiniyattam performers under lush trees",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhavinesh Bharathan Photography",
    description: "Wedding & commercial photography and filmmaking team in Kerala, across India, and worldwide.",
    images: ["/images/client/1gSBrueeIOGPaTG6-jYQj5kTwrv8aUexr_DSC07008.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
      },
    ],
  },
  manifest: "/site.webmanifest",
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Photographer",
      "@id": "https://www.bhavineshbharathan.com/#photographer",
      name: "Bhavinesh Bharathan Photography",
      url: "https://www.bhavineshbharathan.com",
      telephone: "+919544885698",
      email: "bhavineshbharathan@gmail.com",
      image:
        "https://www.bhavineshbharathan.com/images/client/1gSBrueeIOGPaTG6-jYQj5kTwrv8aUexr_DSC07008.jpg",
      areaServed: [
        { "@type": "State", name: "Kerala" },
        { "@type": "Country", name: "India" },
        { "@type": "Place", name: "Worldwide" },
      ],
      sameAs: [
        "https://instagram.com/bhavinesh_bharathan",
        "https://youtube.com/@bhavinesh_bharathan?si=koxylJ8cPVBQS2K8",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.bhavineshbharathan.com/#website",
      name: "Bhavinesh Bharathan Photography",
      url: "https://www.bhavineshbharathan.com",
      publisher: {
        "@id": "https://www.bhavineshbharathan.com/#photographer",
      },
      creator: {
        "@type": "Organization",
        name: "Underflow Creatives",
        founder: {
          "@type": "Person",
          name: "Adhithyan Palakkal",
        },
        email: "underflow.creative@gmail.com",
        sameAs: ["https://www.instagram.com/underflow.creatives/"],
      },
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
      className={`${cormorant.variable} ${outfit.variable} ${inter.variable} ${playfair.variable}`}
    >
      <body className="bg-primary text-[#e8e4df] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <CursorProvider>
          <LenisProvider>
            <LoadingScreen />
            <CustomCursor />
            <Navigation />
            <NoiseOverlay />
            <FloatingEnquire />
            <WhatsAppButton />
            <main>{children}</main>
            <Footer />
          </LenisProvider>
        </CursorProvider>
      </body>
    </html>
  );
}
