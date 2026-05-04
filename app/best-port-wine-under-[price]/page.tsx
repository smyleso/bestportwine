import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { WineGrid } from "@/components/WineGrid/WineGrid";
import { AnimatedSection } from "@/components/AnimatedSection/AnimatedSection";
import { getWinesByPriceRange } from "@/lib/wines";
import { PRICE_TIERS } from "@/lib/constants";
import styles from "./page.module.css";

interface PriceTierPageProps {
  params: { price: string };
}

const VALID_PRICES = ["20", "30", "50", "100"];

export async function generateStaticParams() {
  return VALID_PRICES.map((price) => ({ price }));
}

export async function generateMetadata({
  params,
}: PriceTierPageProps): Promise<Metadata> {
  if (!VALID_PRICES.includes(params.price)) return {};
  const price = parseInt(params.price);

  return {
    title: `Best Port Wine Under $${price} — Top Picks Reviewed & Ranked`,
    description: `Discover the best port wines under $${price}. Expert reviews, tasting notes, and the best value bottles you can buy online.`,
    alternates: {
      canonical: `https://bestportwine.com/best-port-wine-under-${price}`,
    },
  };
}

export default function PriceTierPage({ params }: PriceTierPageProps) {
  if (!VALID_PRICES.includes(params.price)) notFound();

  const maxPrice = parseInt(params.price);
  const wines = getWinesByPriceRange(maxPrice);
  const currentSlug = `best-port-wine-under-${maxPrice}`;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              {
                label: `Under $${maxPrice}`,
                href: `/best-port-wine-under-${maxPrice}`,
              },
            ]}
          />
          <AnimatedSection>
            <h1 className={styles.title}>
              Best Port Wine Under ${maxPrice}
            </h1>
            <p className={styles.subtitle}>
              Exceptional port wines that deliver outstanding quality without
              breaking the bank. Every bottle here earns its place through
              taste, not price tag.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className={styles.body}>
        <AnimatedSection>
          <p className={styles.intro}>
            You don&apos;t need to spend a fortune to enjoy outstanding port wine.
            At the under-${maxPrice} price point, you&apos;ll find{" "}
            {maxPrice <= 20
              ? "excellent rubies, fine tawnies, and approachable LBVs"
              : maxPrice <= 30
              ? "age-statement tawnies, premium LBVs, and exceptional reserve rubies"
              : maxPrice <= 50
              ? "superb 20-year tawnies, colheitas, and top-rated LBVs"
              : "almost every style of port including outstanding aged tawnies and some entry-level vintage ports"}
            {" "}that offer genuine pleasure and excellent value.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <h2 className={styles.winesHeading}>
            Top {wines.length} Picks Under ${maxPrice}
          </h2>
        </AnimatedSection>

        <WineGrid wines={wines} variant="ranked" showControls />

        <div className={styles.otherPrices}>
          <span className={styles.otherPricesTitle}>Other Price Ranges</span>
          <div className={styles.priceLinks}>
            {PRICE_TIERS.map((tier) => (
              <Link
                key={tier.slug}
                href={`/${tier.slug}`}
                className={`${styles.priceLink} ${
                  tier.slug === currentSlug ? styles.priceLinkActive : ""
                }`}
              >
                {tier.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
