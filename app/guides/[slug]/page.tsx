import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { WineCard } from "@/components/WineCard/WineCard";
import { AnimatedSection } from "@/components/AnimatedSection/AnimatedSection";
import { getGuideBySlug, getAllGuideSlugs } from "@/lib/guides";
import { getWineBySlug } from "@/lib/wines";
import { generateArticleSchema } from "@/lib/schema";
import styles from "./page.module.css";

interface GuidePageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const guide = getGuideBySlug(params.slug);
  if (!guide) return {};

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `https://bestportwine.com/guides/${guide.slug}`,
      type: "article",
    },
    alternates: {
      canonical: `https://bestportwine.com/guides/${guide.slug}`,
    },
  };
}

export default function GuidePage({ params }: GuidePageProps) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) notFound();

  const articleSchema = generateArticleSchema(guide);
  const relatedWines = guide.relatedWines
    .map((slug) => getWineBySlug(slug))
    .filter((w): w is NonNullable<typeof w> => w !== undefined);

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <section className={styles.header}>
        <div className={styles.headerInner}>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Guides", href: "/guides/how-to-drink-port-wine" },
              { label: guide.title, href: `/guides/${guide.slug}` },
            ]}
          />
          <AnimatedSection>
            <span className={styles.eyebrow}>Guide</span>
            <h1 className={styles.title}>{guide.title}</h1>
            <p className={styles.excerpt}>{guide.excerpt}</p>
          </AnimatedSection>
        </div>
      </section>

      <div className={styles.body}>
        <AnimatedSection>
          <div
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: guide.content }}
          />
        </AnimatedSection>

        {relatedWines.length > 0 && (
          <section className={styles.relatedWines}>
            <h2 className={styles.relatedTitle}>Featured Wines</h2>
            <div className={styles.relatedGrid}>
              {relatedWines.slice(0, 3).map((wine) => (
                <WineCard key={wine.slug} wine={wine} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
