import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { BuyButton } from "@/components/BuyButton/BuyButton";
import { FlavorProfile } from "@/components/FlavorProfile/FlavorProfile";
import { FAQ } from "@/components/FAQ/FAQ";
import { WineCard } from "@/components/WineCard/WineCard";
import { AnimatedSection } from "@/components/AnimatedSection/AnimatedSection";
import { getWineBySlug, getAllWineSlugs, getRelatedWines } from "@/lib/wines";
import { getCategoryBySlug } from "@/lib/categories";
import { generateProductSchema } from "@/lib/schema";
import { CATEGORY_DISPLAY } from "@/lib/constants";
import styles from "./page.module.css";

interface WinePageProps {
  params: { category: string; wine: string };
}

export async function generateStaticParams() {
  return getAllWineSlugs();
}

export async function generateMetadata({
  params,
}: WinePageProps): Promise<Metadata> {
  const wine = getWineBySlug(params.wine);
  if (!wine) return {};

  return {
    title: wine.metaTitle,
    description: wine.metaDescription,
    openGraph: {
      title: wine.metaTitle,
      description: wine.metaDescription,
      url: `https://bestportwine.com/${wine.category}/${wine.slug}`,
      type: "article",
    },
    alternates: {
      canonical: `https://bestportwine.com/${wine.category}/${wine.slug}`,
    },
  };
}

export default function WinePage({ params }: WinePageProps) {
  const wine = getWineBySlug(params.wine);
  if (!wine) notFound();

  const category = getCategoryBySlug(wine.category);
  const categoryDisplay = CATEGORY_DISPLAY[wine.category];
  const relatedWines = getRelatedWines(wine);
  const productSchema = generateProductSchema(wine);

  const reviewParagraphs = wine.review.split("\n\n").filter(Boolean);

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className={styles.header}>
        <div className={styles.headerInner}>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              {
                label: category?.name || categoryDisplay?.label || wine.category,
                href: `/${wine.category}`,
              },
              { label: wine.name, href: `/${wine.category}/${wine.slug}` },
            ]}
          />
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.main}>
          {/* Wine header with image and key info */}
          <AnimatedSection>
            <div className={styles.wineHeader}>
              <div className={styles.imageContainer}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={wine.image}
                  alt={wine.name}
                  className={styles.bottleImage}
                />
              </div>

              <div className={styles.wineInfo}>
                <span className={styles.producer}>{wine.producer}</span>
                <h1 className={styles.wineName}>{wine.name}</h1>
                <p className={styles.whyWeLoveIt}>{wine.whyWeLoveIt}</p>

                <div className={styles.quickStats}>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Category</span>
                    <span className={styles.statValue}>
                      <Link href={`/${wine.category}`}>
                        {categoryDisplay?.label || wine.category}
                      </Link>
                    </span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Price</span>
                    <span className={styles.statValue}>
                      ${wine.priceRange.low} &ndash; ${wine.priceRange.high}
                    </span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>ABV</span>
                    <span className={styles.statValue}>{wine.abv}%</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Region</span>
                    <span className={styles.statValue}>{wine.region}</span>
                  </div>
                  {wine.year && (
                    <div className={styles.stat}>
                      <span className={styles.statLabel}>Vintage</span>
                      <span className={styles.statValue}>{wine.year}</span>
                    </div>
                  )}
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Serving Temp</span>
                    <span className={styles.statValue}>{wine.servingTemp}</span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Review */}
          <AnimatedSection>
            <section className={styles.reviewSection}>
              <h2 className={styles.sectionTitle}>Our Review</h2>
              <div className={styles.reviewText}>
                {reviewParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          </AnimatedSection>

          {/* Tasting Notes */}
          <AnimatedSection>
            <section className={styles.tastingNotes}>
              <h2 className={styles.sectionTitle}>Tasting Notes</h2>
              <div className={styles.tastingGrid}>
                <div className={styles.tastingItem}>
                  <span className={styles.tastingLabel}>Appearance</span>
                  <span className={styles.tastingValue}>
                    {wine.tastingNotes.appearance}
                  </span>
                </div>
                <div className={styles.tastingItem}>
                  <span className={styles.tastingLabel}>Nose</span>
                  <span className={styles.tastingValue}>
                    {wine.tastingNotes.nose}
                  </span>
                </div>
                <div className={styles.tastingItem}>
                  <span className={styles.tastingLabel}>Palate</span>
                  <span className={styles.tastingValue}>
                    {wine.tastingNotes.palate}
                  </span>
                </div>
                <div className={styles.tastingItem}>
                  <span className={styles.tastingLabel}>Finish</span>
                  <span className={styles.tastingValue}>
                    {wine.tastingNotes.finish}
                  </span>
                </div>
              </div>
            </section>
          </AnimatedSection>

          {/* Food Pairings */}
          <AnimatedSection>
            <section className={styles.pairings}>
              <h2 className={styles.sectionTitle}>Food Pairings</h2>
              <div className={styles.pairingsList}>
                {wine.foodPairings.map((pairing) => (
                  <span key={pairing} className={styles.pairingTag}>
                    {pairing}
                  </span>
                ))}
              </div>
            </section>
          </AnimatedSection>

          {/* Producer Info */}
          <AnimatedSection>
            <section className={styles.producerSection}>
              <h3 className={styles.sectionTitle}>
                About {wine.producer}
              </h3>
              <p className={styles.producerText}>{wine.producerInfo}</p>
            </section>
          </AnimatedSection>

          {/* FAQ */}
          {wine.faq && wine.faq.length > 0 && (
            <div className={styles.faqSection}>
              <FAQ faqs={wine.faq} title={`${wine.name} FAQ`} />
            </div>
          )}

          {/* Related Wines */}
          {relatedWines.length > 0 && (
            <section className={styles.relatedSection}>
              <h2 className={styles.sectionTitle}>You Might Also Like</h2>
              <div className={styles.relatedGrid}>
                {relatedWines.slice(0, 3).map((related) => (
                  <WineCard key={related.slug} wine={related} />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarSticky}>
            <div className={styles.ratingBox}>
              <span className={styles.ratingLabel}>Our Rating</span>
              <div>
                <span className={styles.ratingScore}>{wine.rating}</span>
                <span className={styles.ratingOutOf}>/100</span>
              </div>
            </div>

            <FlavorProfile
              flavorProfile={wine.flavorProfile}
              body={wine.body}
              sweetness={wine.sweetness}
            />

            <BuyButton affiliateLinks={wine.affiliateLinks} />
          </div>
        </aside>
      </div>
    </div>
  );
}
