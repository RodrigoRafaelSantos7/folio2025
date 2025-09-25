export const siteConfig = {
  name: "Rodrigo Santos - Software Engineer",
  applicationName: "folio2025",
  template: "%s | Rodrigo Santos",
  url: "https://rodrigosantos.dev",
  generator: "Next.js",
  description:
    "rodrigo santos is a software engineer. built things mainly on the web, using typescript and more.",
  keywords: ["Rodrigo Santos", "Software Engineer", "Portfolio"],
  links: {
    github: "https://github.com/RodrigoRafaelSantos7",
    linkedin: "https://www.linkedin.com/in/rodrigosantos7/",
    email: "hello@rodrigosantos.dev",
  },
  authors: [
    {
      name: "Rodrigo Santos",
      url: "https://rodrigosantos.dev",
    },
  ],
  creator: "RodrigoRafaelSantos7",
  alternates: {
    canonical: "https://rodrigosantos.dev",
    languages: {
      "en-US": "https://rodrigosantos.dev",
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Rodrigo Santos - Software Engineer",
    description:
      "rodrigo santos is a software engineer. built things mainly on the web, using typescript and more.",
    url: "https://rodrigosantos.dev",
    siteName: "Rodrigo Santos Portfolio 2025",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.cdn.rodrigosantos.dev/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rodrigo Santos - Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rodrigo Santos - Software Engineer",
    description:
      "rodrigo santos is a software engineer. built things mainly on the web, using typescript and more.",
    images: ["https://www.cdn.rodrigosantos.dev/og-image.png"],
    creator: "@RodrigoRafaelSantos7",
  },
  manifest: "https://rodrigosantos.dev/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
    },
  },
};

export type SiteConfig = typeof siteConfig;
