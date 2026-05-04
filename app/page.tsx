import Link from "next/link";
import { Hero } from "@/components/Hero/Hero";
import { WineGrid } from "@/components/WineGrid/WineGrid";
import { CategoryCard } from "@/components/CategoryCard/CategoryCard";
import { AnimatedSection } from "@/components/AnimatedSection/AnimatedSection";
import { getTopWines, getWinesByCategory } from "@/lib/wines";
import { getAllCategories } from "@/lib/categories";
import { CATEGORY_DISPLAY } from "@/lib/constants";
import { generateItemListSchema } from "@/lib/schema";
import styles from "./page.module.css";

export default function HomePage() {
  const topWines = getTopWines(9);
  const categories = getAllCategories();

  const itemListSchema = generateItemListSchema(
    topWines,
    "Best Port Wines — Top Picks for 2026",
    "https://bestportwine.com"
  );

  const guides = [
    {
      slug: "how-to-drink-port-wine",
      title: "How to Drink Port Wine: A Complete Guide",
      excerpt:
        "Everything you need to know about serving temperature, glassware, decanting, and when to drink port.",
    },
    {
      slug: "port-wine-for-beginners",
      title: "Best Port Wine for Beginners",
      excerpt:
        "New to port? Start here. We break down the styles, suggest bottles, and answer common questions.",
    },
    {
      slug: "tawny-vs-ruby-port",
      title: "Tawny vs Ruby Port: What's the Difference?",
      excerpt:
        "The two major styles explained — production, flavor, aging, price, and when to choose each.",
    },
    {
      slug: "port-wine-food-pairing",
      title: "Port Wine Food Pairing Guide",
      excerpt:
        "From blue cheese to chocolate, discover the best food pairings for every style of port.",
    },
    {
      slug: "how-port-wine-is-made",
      title: "How Port Wine is Made",
      excerpt:
        "From the terraced vineyards of the Douro to the lodges of Vila Nova de Gaia — the full process.",
    },
    {
      slug: "storing-and-decanting-port",
      title: "Storing and Decanting Port Wine",
      excerpt:
        "Vintage port needs decanting. Tawny doesn't. Learn the rules for every style.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <Hero />

      {/* Top Picks Section */}
      <section className={styles.topPicks}>
        <div className={styles.topPicksInner}>
          <AnimatedSection>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.sectionTitle}>Top-Rated Port Wines</h2>
                <p className={styles.sectionSubtitle}>
                  Our highest-scoring bottles across all categories, selected for
                  exceptional quality and value.
                </p>
              </div>
              <Link href="/tawny-port" className={styles.viewAll}>
                View All Reviews &rarr;
              </Link>
            </div>
          </AnimatedSection>

          <WineGrid wines={topWines} variant="grid" />
        </div>
      </section>

      {/* Categories Section */}
      <section className={styles.categories}>
        <div className={styles.categoriesInner}>
          <AnimatedSection>
            <h2 className={styles.categoriesTitle}>Explore by Style</h2>
            <p className={styles.categoriesSubtitle}>
              Port wine comes in many styles, from rich vintage ports to crisp whites.
              Find the category that suits your palate.
            </p>
          </AnimatedSection>

          <div className={styles.categoriesGrid}>
            {categories.map((cat, i) => {
              const display = CATEGORY_DISPLAY[cat.slug];
              const wineCount = getWinesByCategory(cat.slug).length;
              return (
                <AnimatedSection key={cat.slug} delay={i * 0.08}>
                  <CategoryCard
                    name={cat.name}
                    slug={cat.slug}
                    description={cat.description}
                    wineCount={wineCount}
                    color={display?.color || "#722F37"}
                  />
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiz CTA */}
      <section className={styles.quizCta}>
        <div className={styles.quizCtaInner}>
          <AnimatedSection>
            <h2 className={styles.quizCtaTitle}>Not Sure Where to Start?</h2>
            <p className={styles.quizCtaText}>
              Take our 60-second wine finder quiz and get personalized
              recommendations matched to your taste preferences and budget.
            </p>
            <Link href="/find-your-port" className={styles.quizCtaButton}>
              Take the Quiz &rarr;
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Guides Section */}
      <section className={styles.guides}>
        <div className={styles.guidesInner}>
          <AnimatedSection>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.sectionTitle}>Port Wine Guides</h2>
                <p className={styles.sectionSubtitle}>
                  Deepen your understanding of port with our expertly written guides.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <div className={styles.guidesGrid}>
            {guides.map((guide, i) => (
              <AnimatedSection key={guide.slug} delay={i * 0.08}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className={styles.guideCard}
                >
                  <span className={styles.guideLabel}>Guide</span>
                  <h3 className={styles.guideTitle}>{guide.title}</h3>
                  <p className={styles.guideExcerpt}>{guide.excerpt}</p>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
