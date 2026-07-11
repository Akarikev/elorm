import type { Metadata } from "next";
import { ViewTransitions } from "next-view-transitions";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ui/theme-provider";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elorm.xyz"),
  title: {
    default: "elorm.tsx",
    template: "%s | elorm.tsx",
  },
  description:
    "elorm - it feels good when the code works! 😭",

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  applicationName: "elorm.tsx Portfolio",
  authors: [{ name: "Prince D. Elorm", url: "https://elorm.xyz" }],
  creator: "Prince D. Elorm",
  publisher: "Prince D. Elorm",

  keywords: [
    "Prince D. Elorm",
    "elorm.tsx",
    "software engineer",
    "software engineer",
    "React developer",
    "Next.js developer",
    "TypeScript developer",
    "All Labs engineer",
    "Ghana developer",
    "African tech",
    "AI solutions",
    "web developer portfolio",
    "hire software engineer",
    "creative developer",
    "full stack developer",
    "JavaScript developer",
    "Tailwind CSS",
    "Node.js developer",
    "tech blog",
    "programming tutorials",
    "developer jobs",
    "remote developer",
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://elorm.xyz",
    title: "elorm.tsx",
    description: "elorm - it feels good when the code works! 😭",
    siteName: "elorm.tsx",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "elorm.tsx",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "elorm.tsx",
    description: "elorm - it feels good when the code works! 😭",
    creator: "@elorm_elom",
    site: "@elorm_elom",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  category: "technology",
  classification: "Portfolio Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Prince D. Elorm",
    alternateName: "elorm.tsx",
    url: "https://elorm.xyz",
    image: "https://elorm.xyz/guy.webp",
    sameAs: [
      "https://twitter.com/elorm_elom",
      "https://github.com/Akarikev",
      "https://linkedin.com/in/prince-elorm",
    ],
    jobTitle: "Software Engineer",
    worksFor: {
      "@type": "Organization",
      name: "All Labs",
      url: "https://africanlanguageslab.com",
    },
    alumniOf: {
      "@type": "Country",
      name: "Ghana",
    },
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Frontend Development",
      "Web Development",
      "AI Solutions",
      "Machine Learning",
    ],
    description: "elorm - it feels good when the code works! 😭",
  };

  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        </head>
        <body
          className={cn(
            "min-h-screen bg-background font-sans antialiased grainy",
            geistSans.variable,
            geistMono.variable
          )}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            enableColorScheme
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
