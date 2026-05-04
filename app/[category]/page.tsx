import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { WineGrid } from "@/components/WineGrid/WineGrid";
import { FAQ } from "@/components/FAQ/FAQ";
import { AnimatedSection } from "@/components/AnimatedSection/AnimatedSection";
import { getCategoryBySlug, getAllCategorySlugs } from "@/lib/categories";
import { getWinesByCategory } from "@/lib/wines";
import { generateItemListSchema } from "@/lib/schema";
import styles from "./page.module.css";

interface CategoryPageProps {
  params: { category: string };
}

export async function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryBySlug(params.category);
  if (!category) return {};

  return {
    title: category.metaTitle,
    description: category.metaDescription,
    openGraph: {
      title: category.metaTitle,
      description: category.metaDescription,
      url: `https://bestportwine.com/${category.slug}`,
    },
    alternates: {
      canonical: `https://bestportwine.com/${category.slug}`,
    },
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.category);
  if (!category) notFound();

  const wines = getWinesByCategory(params.category);
  const itemListSchema = generateItemListSchema(
    wines,
    `Best ${category.name} — Top Picks Reviewed & Ranked`,
    "https://bestportwine.com"
  );

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: category.name, href: `/${category.slug}` },
            ]}
          />
          <AnimatedSection>
            <h1 className={styles.categoryName}>
              Best {category.name}
            </h1>
            <p className={styles.categoryDescription}>
              {category.description}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className={styles.body}>
        <AnimatedSection>
          <div
            className={styles.longDescription}
            dangerouslySetInnerHTML={{ __html: category.longDescription }}
          />
        </AnimatedSection>

        <AnimatedSection>
          <div className={styles.details}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Serving Temperature</span>
              <span className={styles.detailValue}>{category.servingTips}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Best For</span>
              <span className={styles.detailValue}>
                {category.idealFor.join(", ")}
              </span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <h2 className={styles.winesHeading}>
            Our Top {wines.length} {category.name} Picks
          </h2>
        </AnimatedSection>

        <WineGrid wines={wines} variant="ranked" showControls />

        {category.faq && category.faq.length > 0 && (
          <div className={styles.faqSection}>
            <FAQ faqs={category.faq} title={`${category.name} FAQ`} />
          </div>
        )}
      </div>
    </div>
  );
}
