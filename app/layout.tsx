import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";

// Lazy-loaded: the chat widget is not needed for first paint / LCP.
const ChatWidget = dynamic(() => import("@/components/ChatWidget"));
import { profile } from "@/data/profile";

const siteUrl = "https://syedwaqarraza.vercel.app";
const homeTitle = "Syed Waqar Raza Zaidi — AI Engineer in Islamabad, Pakistan";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// JetBrains Mono: monospace for headings, labels, and terminal-style text.
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s | ${profile.name}`,
  },
  description: profile.seoDescription,
  keywords: [
    "Syed Waqar Raza Zaidi",
    "Syed Waqar Raza",
    "Syed Waqar",
    "Waqar Zaidi",
    "Waqar",
    "AI Engineer",
    "AI Engineer in Islamabad",
    "AI Engineer Islamabad",
    "AI Engineer Pakistan",
    "Syed AI Engineer",
    "Python Developer Islamabad",
    "Machine Learning Engineer Pakistan",
    "RAG Developer",
    "LLM Engineer",
    "waki44",
  ],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "UJN524NbaFLvwblfhlseRRld4NwQKsaiJz9QtUCwjiQ",
  },
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: profile.name,
    title: homeTitle,
    description: profile.seoDescription,
    locale: "en_US",
    images: [{ url: "/og-image.jpg", width: 1200, height: 600, alt: `${profile.name} — AI Engineer, Portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: profile.seoDescription,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// Structured data: tells Google / recruiter search tools exactly who this
// person is, what he does, and which profiles are his (sameAs disambiguates
// him from other people named Waqar Zaidi). The graph ties the Person to
// this profile page and website so search engines treat them as one entity.
const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${profile.name} — Portfolio`,
      alternateName: ["Syed Waqar Raza", "Waqar Zaidi", "Waqar"],
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
      about: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: homeTitle,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      givenName: "Syed Waqar Raza",
      familyName: "Zaidi",
      alternateName: ["Waqar", "Syed Waqar", "Syed Waqar Raza", "Waqar Zaidi", "waki44"],
      jobTitle: "AI Engineer",
      email: `mailto:${profile.email}`,
      nationality: "Pakistani",
      knowsLanguage: ["Urdu", "English"],
      worksFor: { "@type": "Organization", name: "Clockwrk" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Federal Urdu University of Arts, Science and Technology (FUUAST)",
      },
      hasOccupation: {
        "@type": "Occupation",
        name: "AI Engineer",
        occupationLocation: { "@type": "City", name: "Islamabad" },
        skills: "Python, Machine Learning, LLMs, RAG, FastAPI, React",
      },
  description: profile.summary,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  knowsAbout: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "RAG", "LLMs", "Python Automation", "FastAPI", "React", "Data Analytics", "Computer Vision", "NLP"],
      image: `${siteUrl}${profile.photo}`,
      mainEntityOfPage: { "@id": `${siteUrl}/#profilepage` },
      sameAs: [
        "https://github.com/waki44",
        "https://www.linkedin.com/in/syed-waqar-raza-zaidi/",
        "https://www.instagram.com/waki_44/",
        "https://x.com/raza_syedwaqar",
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // "dark" is permanent: the redesign is a dark-only theme, so the
      // dark: variants below always apply and no theme toggle is needed.
      className={`${geistSans.variable} ${jetbrains.variable} dark h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-black font-sans text-zinc-100">
        {/* Film-grain texture overlay. */}
        <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[90]" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
