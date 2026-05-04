export const SITE_NAME = "bestportwine.com";
export const SITE_URL = "https://bestportwine.com";
export const SITE_DESCRIPTION =
  "Expert port wine reviews, tasting notes, food pairings, and buying guides. Find the best port wine for every occasion and budget.";

export const PRICE_TIERS = [
  { slug: "best-port-wine-under-20", label: "Under $20", max: 20 },
  { slug: "best-port-wine-under-30", label: "Under $30", max: 30 },
  { slug: "best-port-wine-under-50", label: "Under $50", max: 50 },
  { slug: "best-port-wine-under-100", label: "Under $100", max: 100 },
];

export const CATEGORY_DISPLAY: {
  [key: string]: { label: string; shortLabel: string; color: string };
} = {
  "vintage-port": {
    label: "Vintage Port",
    shortLabel: "Vintage",
    color: "#4A0E0E",
  },
  "tawny-port": {
    label: "Tawny Port",
    shortLabel: "Tawny",
    color: "#8B5E3C",
  },
  "colheita-port": {
    label: "Colheita Port",
    shortLabel: "Colheita",
    color: "#9B6B3D",
  },
  "lbv-port": {
    label: "Late Bottled Vintage (LBV)",
    shortLabel: "LBV",
    color: "#5C1A1A",
  },
  "ruby-port": {
    label: "Ruby Port",
    shortLabel: "Ruby",
    color: "#722F37",
  },
  "white-port": {
    label: "White Port",
    shortLabel: "White",
    color: "#C5973B",
  },
  "rose-port": {
    label: "Ros\u00e9 Port",
    shortLabel: "Ros\u00e9",
    color: "#C48B8B",
  },
  "crusted-port": {
    label: "Crusted Port",
    shortLabel: "Crusted",
    color: "#3D3630",
  },
};

export const STYLE_LINKS = [
  { href: "/tawny-port", label: "Tawny" },
  { href: "/vintage-port", label: "Vintage" },
  { href: "/ruby-port", label: "Ruby" },
  { href: "/lbv-port", label: "LBV" },
  { href: "/colheita-port", label: "Colheita" },
  { href: "/white-port", label: "White" },
  { href: "/rose-port", label: "Rosé" },
  { href: "/crusted-port", label: "Crusted" },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/guides/how-to-drink-port-wine", label: "Guides" },
  { href: "/find-your-port", label: "Wine Finder" },
];
