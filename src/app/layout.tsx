import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import MobileStickyBar from "@/components/ui/MobileStickyBar";
import { LanguageProvider } from "@/context/LanguageContext";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-main",
});

const siteUrl = "https://vsmiledental.co.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "V Smile Dental Care | Best Dentist in Meerut | Precision Dentistry",
    template: "%s | V Smile Dental Care",
  },
  description:
    "V Smile Dental Care — Meerut's most advanced multi-specialty dental clinic. Led by Dr. Yash Singh. Painless root canals, dental implants, orthodontics, cosmetic dentistry & more. Book your appointment today.",
  keywords: [
    "dentist in Meerut",
    "best dental clinic Meerut",
    "V Smile Dental Care",
    "Dr Yash Singh dentist",
    "root canal Meerut",
    "dental implants Meerut",
    "orthodontist Meerut",
    "teeth whitening Meerut",
    "cosmetic dentistry Meerut",
  ],
  openGraph: {
    title: "V Smile Dental Care | Best Dentist in Meerut",
    description:
      "Meerut's most advanced multi-specialty dental clinic. Painless treatments, expert MDS specialists, and state-of-the-art facilities.",
    url: siteUrl,
    siteName: "V Smile Dental Care",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/vsmile-light.webp",
        width: 1200,
        height: 630,
        alt: "V Smile Dental Care - Best Dentist in Meerut",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "V Smile Dental Care | Best Dentist in Meerut",
    description:
      "Meerut's most advanced multi-specialty dental clinic. Book your appointment today.",
    images: ["/images/vsmile-light.webp"],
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
  alternates: {
    canonical: siteUrl,
  },
};

// JSON-LD structured data for LocalBusiness + DentalClinic
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "LocalBusiness", "MedicalOrganization"],
  name: "V Smile Dental Care",
  alternateName: "V Smile Dental Clinic Meerut",
  description:
    "Meerut's most advanced multi-specialty dental clinic led by Dr. Yash Singh. Offering painless root canals, dental implants, orthodontics, cosmetic dentistry & comprehensive oral care.",
  url: siteUrl,
  telephone: "+91-9027093868",
  email: "VSMILECARE@gmail.com",
  image: `${siteUrl}/images/vsmile-light.webp`,
  logo: `${siteUrl}/images/logo-optimized.webp`,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Parshvnath Residency, Exotica, A-43, Canal Rd",
    addressLocality: "Meerut",
    addressRegion: "Uttar Pradesh",
    postalCode: "250001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "28.9845",
    longitude: "77.7064",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "17:00",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "150",
    bestRating: "5",
  },
  medicalSpecialty: [
    "Cosmetic Dentistry",
    "Orthodontics",
    "Endodontics",
    "Oral Surgery",
    "Pediatric Dentistry",
    "Periodontics",
  ],
  hasMap: "https://maps.google.com/?q=V+Smile+Dental+Care+Meerut",
  sameAs: [
    "https://www.facebook.com/vsmiledentalclinicmrt/",
    "https://www.instagram.com/clinicvsmiledental/",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Favicon */}
        <link rel="icon" href="/favicon-32.png" type="image/png" />
        {/* Google Analytics 4 */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXXXXX'}`}></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXXXXX'}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        {/* Dark mode: apply theme before paint to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(t==null&&window.matchMedia("(prefers-color-scheme:dark)").matches)){document.documentElement.classList.add("dark-theme");document.body&&document.body.classList.add("dark-theme")}}catch(e){}})()`,
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
          <MobileStickyBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
