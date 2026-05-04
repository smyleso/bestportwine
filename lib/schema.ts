import { Wine, Category, Guide } from "./types";

export function generateProductSchema(wine: Wine) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: wine.name,
    description: wine.metaDescription,
    image: `https://bestportwine.com${wine.image}`,
    brand: {
      "@type": "Brand",
      name: wine.producer,
    },
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: wine.rating,
        bestRating: 100,
        worstRating: 0,
      },
      author: {
        "@type": "Organization",
        name: "bestportwine.com",
      },
      reviewBody: wine.whyWeLoveIt,
      datePublished: wine.datePublished,
    },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: wine.priceRange.low,
      highPrice: wine.priceRange.high,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      offerCount: Object.keys(wine.affiliateLinks).length,
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Category",
        value: wine.category,
      },
      {
        "@type": "PropertyValue",
        name: "ABV",
        value: `${wine.abv}%`,
      },
      {
        "@type": "PropertyValue",
        name: "Region",
        value: wine.region,
      },
    ],
  };
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateItemListSchema(
  wines: Wine[],
  listName: string,
  baseUrl: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    numberOfItems: wines.length,
    itemListElement: wines.map((wine, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: wine.name,
        url: `${baseUrl}/${wine.category}/${wine.slug}`,
        image: `${baseUrl}${wine.image}`,
        review: {
          "@type": "Review",
          reviewRating: {
            "@type": "Rating",
            ratingValue: wine.rating,
            bestRating: 100,
          },
          author: {
            "@type": "Organization",
            name: "bestportwine.com",
          },
        },
        offers: {
          "@type": "AggregateOffer",
          lowPrice: wine.priceRange.low,
          highPrice: wine.priceRange.high,
          priceCurrency: "USD",
        },
      },
    })),
  };
}

export function generateArticleSchema(guide: Guide) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    image: `https://bestportwine.com${guide.image}`,
    author: {
      "@type": "Organization",
      name: "bestportwine.com",
      url: "https://bestportwine.com",
    },
    publisher: {
      "@type": "Organization",
      name: "bestportwine.com",
      url: "https://bestportwine.com",
    },
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://bestportwine.com/guides/${guide.slug}`,
    },
  };
}
