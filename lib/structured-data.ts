import { site } from "@/lib/site";

const base = site.url.replace(/\/$/, "");

export function absoluteUrl(path: string): string {
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function serviceJsonLd({
  name,
  description,
  path,
  lowPrice,
  highPrice,
  offerCount,
}: {
  name: string;
  description: string;
  path: string;
  lowPrice: string;
  highPrice: string;
  offerCount: number;
}) {
  const offers =
    lowPrice === highPrice
      ? {
          "@type": "Offer",
          priceCurrency: "USD",
          price: lowPrice,
          url: absoluteUrl(path),
        }
      : {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice,
          highPrice,
          offerCount: String(offerCount),
          url: absoluteUrl(path),
        };

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: absoluteUrl(path),
    areaServed: "Worldwide",
    provider: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
    },
    offers,
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  image,
  datePublished,
}: {
  headline: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    image: absoluteUrl(image),
    datePublished,
    dateModified: datePublished,
    author: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/branding/refpaw-icon.svg"),
      },
    },
  };
}

export function profilePageJsonLd({
  name,
  description,
  path,
  image,
  sameAs,
}: {
  name: string;
  description: string;
  path: string;
  image: string;
  sameAs: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(path),
    mainEntity: {
      "@type": "Person",
      name,
      description,
      image: absoluteUrl(image),
      sameAs,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl("/"),
    description: site.tagline,
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
