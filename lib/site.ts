import type { Metadata } from "next";

export const siteConfig = {
  name: "oryensolutions",
  legalName: "Oryen Solutions",
  description:
    "oryensolutions is a software development company in Ahmedabad, Gujarat, India delivering web development, SaaS development, CRM development, mobile app development, AI automation, API integrations, and enterprise software solutions for global clients.",
  shortDescription:
    "Custom software, AI automation, and integration engineering for growth-focused businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.oryensolutions.com",
  email: "info@oryensolutions.com",
  phone: "+91 92658 85370",
  addressLocality: "Ahmedabad",
  addressRegion: "Gujarat",
  postalCode: "380001",
  addressCountry: "IN",
  areaServed: ["Ahmedabad", "Gujarat", "India", "Worldwide"],
  socialLinks: [
    "https://www.instagram.com/oryensolutions/",
    "https://www.linkedin.com/company/oryen-solutions/about/",
  ],
  /** Brand spellings people type into Google. Schema alternateName ties them all to one entity. */
  brandKeywords: ["oryensolutions", "oryen solutions", "oryensolutions.com", "oryensolutions ahmedabad"] as string[],
  alternateNames: ["Oryen Solutions", "OryenSolutions", "Oryen", "oryensolutions.com"] as string[],
  /** Site-wide focus keywords: the brand plus the top commercial terms. Pages add their own on top. */
  keywords: [
    "oryensolutions",
    "software company in Ahmedabad",
    "outsource software development to India",
    "outsource web development to India",
    "hire dedicated developers India",
    "React Native app development cost",
    "cross platform app development cost",
    "AI automation for small business",
    "AI agent development company",
    "custom CRM development",
    "custom software development company India",
    "web development company India",
    "mobile app development company India",
    "SaaS development company",
  ] as string[],
} as const;

export const routes = {
  home: "/",
  about: "/about",
  agileMindset: "/agile-mindset",
  careers: "/careers",
  contact: "/contact-us",
  services: "/services",
  servicesWeb: "/services/web-development-digital-solutions",
  servicesAutomation: "/services/software-integration-custom-automation",
  blog: "/blog",
  privacy: "/privacy-policy",
  terms: "/terms",
  thankYou: "/thank-you",
  ahmedabad: "/software-company-ahmedabad",
  costCalculator: "/project-cost-calculator",
} as const;

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.url).toString();
}

type MetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /**
   * Share image. Defaults to the site-wide generated card; routes with their own
   * opengraph-image file (services, blog posts) override it automatically.
   */
  image?: string;
  type?: "website" | "article";
};

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/opengraph-image",
  type = "website",
}: MetadataOptions): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    keywords: [...new Set([...keywords, ...siteConfig.brandKeywords, ...siteConfig.keywords])],
    category: "technology",
    creator: siteConfig.name,
    publisher: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: "en_US",
      images: [{ url: absoluteUrl(image), alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

export function breadcrumbList(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    slogan: "Custom software, mobile apps and AI automation from Ahmedabad, India",
    foundingLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.addressLocality,
        addressRegion: siteConfig.addressRegion,
        addressCountry: siteConfig.addressCountry,
      },
    },
    knowsAbout: [
      "Custom software development",
      "Web application development",
      "Mobile app development",
      "React Native",
      "Next.js",
      "Laravel",
      "CRM development",
      "SaaS development",
      "AI automation",
      "AI agents",
      "API integration",
      "Software development outsourcing",
    ],
    keywords: siteConfig.brandKeywords.join(", "),
    logo: absoluteUrl("/images/oryen-solutions-logo.png"),
    image: absoluteUrl("/images/oryen-solutions-logo.png"),
    email: siteConfig.email,
    telephone: siteConfig.phone,
    description: siteConfig.description,
    areaServed: siteConfig.areaServed,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.addressLocality,
      addressRegion: siteConfig.addressRegion,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.addressCountry,
    },
    sameAs: siteConfig.socialLinks,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
        telephone: siteConfig.phone,
        areaServed: ["IN", "US", "GB", "AE", "AU", "CA"],
        availableLanguage: ["en"],
      },
    ],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}#localbusiness`,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    parentOrganization: { "@id": `${siteConfig.url}#organization` },
    image: absoluteUrl("/images/oryen-solutions-logo.png"),
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    description: siteConfig.description,
    priceRange: "$$",
    areaServed: siteConfig.areaServed,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.addressLocality,
      addressRegion: siteConfig.addressRegion,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.addressCountry,
    },
    sameAs: siteConfig.socialLinks,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}#website`,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@id": `${siteConfig.url}#organization`,
    },
    inLanguage: "en",
  };
}

export function webPageSchema({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "Service";
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: {
      "@id": `${siteConfig.url}#website`,
    },
    about: {
      "@id": `${siteConfig.url}#organization`,
    },
    primaryImageOfPage: absoluteUrl("/images/oryen-solutions-logo.png"),
    inLanguage: "en",
  };
}

export function faqSchema(questions: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
  keywords = [],
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  keywords?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    url: absoluteUrl(path),
    serviceType,
    provider: {
      "@id": `${siteConfig.url}#organization`,
    },
    areaServed: "Worldwide",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: absoluteUrl(path),
      availableLanguage: ["en"],
    },
    termsOfService: absoluteUrl(routes.contact),
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Startups, SMEs, enterprises",
    },
    keywords: keywords.join(", "),
  };
}

export function articleSchema({
  headline,
  description,
  path,
  image = "/images/agile-mindset.jpg",
}: {
  headline: string;
  description: string;
  path: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    image: absoluteUrl(image),
    author: {
      "@id": `${siteConfig.url}#organization`,
    },
    publisher: {
      "@id": `${siteConfig.url}#organization`,
    },
    mainEntityOfPage: absoluteUrl(path),
  };
}

export function blogPostingSchema({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  keywords = [],
  section,
  image = "/images/oryen-solutions-logo.png",
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  keywords?: string[];
  section?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(path)}#article`,
    headline,
    description,
    url: absoluteUrl(path),
    image: absoluteUrl(image),
    datePublished,
    dateModified,
    articleSection: section,
    keywords: keywords.join(", "),
    inLanguage: "en",
    author: {
      "@id": `${siteConfig.url}#organization`,
    },
    publisher: {
      "@id": `${siteConfig.url}#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(path),
    },
    isPartOf: {
      "@id": `${siteConfig.url}#website`,
    },
  };
}
