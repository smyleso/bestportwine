export interface Wine {
  slug: string;
  name: string;
  producer: string;
  category: string;
  subcategory?: string;
  year?: number | null;
  rating: number;
  priceRange: { low: number; high: number };
  abv: number;
  region: string;
  image: string;
  tastingNotes: {
    appearance: string;
    nose: string;
    palate: string;
    finish: string;
  };
  flavorProfile: string[];
  body: "light" | "medium" | "medium-full" | "full";
  sweetness: "dry" | "off-dry" | "medium-sweet" | "sweet";
  foodPairings: string[];
  servingTemp: string;
  review: string;
  whyWeLoveIt: string;
  producerInfo: string;
  affiliateLinks: {
    [retailer: string]: { url: string; price: number | null };
  };
  faq: { question: string; answer: string }[];
  relatedWines: string[];
  awards?: string[];
  metaTitle: string;
  metaDescription: string;
  datePublished: string;
  dateModified: string;
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  servingTips: string;
  idealFor: string[];
  faq: { question: string; answer: string }[];
}

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  relatedCategories: string[];
  relatedWines: string[];
  datePublished: string;
  dateModified: string;
}

export interface Comparison {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  introduction: string;
  items: string[];
  criteria: {
    name: string;
    description: string;
    values: { [wineCategory: string]: string };
  }[];
  verdict: string;
  faq: { question: string; answer: string }[];
  datePublished: string;
  dateModified: string;
}
