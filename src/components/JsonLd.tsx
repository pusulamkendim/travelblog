export function WebSiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Pusulam Kendim",
    url: "https://pusulamkendim.com",
    description:
      "Seyahat gunlugu, gezi rehberi ve interaktif harita. Asya, Guneydogu Asya ve otesine yolculuklar.",
    author: {
      "@type": "Person",
      name: "Necip",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Necip",
    url: "https://pusulamkendim.com",
    description: "Gezgin, dijital gocebe, seyahat yazari.",
    sameAs: ["https://pusulamkendim.com"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function BlogPostingJsonLd({
  title,
  description,
  datePublished,
  image,
  url,
}: {
  title: string;
  description: string;
  datePublished: string;
  image: string;
  url: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished,
    image,
    url,
    author: {
      "@type": "Person",
      name: "Necip",
      url: "https://pusulamkendim.com",
    },
    publisher: {
      "@type": "Person",
      name: "Necip",
      url: "https://pusulamkendim.com",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
