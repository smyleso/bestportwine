import { Metadata } from "next";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { WineComparison } from "@/components/WineComparison/WineComparison";
import { FAQ } from "@/components/FAQ/FAQ";
import { AnimatedSection } from "@/components/AnimatedSection/AnimatedSection";
import { Comparison } from "@/lib/types";

interface ComparePageProps {
  params: { slug: string };
}

const comparisonsDir = path.join(process.cwd(), "content/comparisons");

function getAllComparisons(): Comparison[] {
  if (!fs.existsSync(comparisonsDir)) return [];
  return fs
    .readdirSync(comparisonsDir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(comparisonsDir, f), "utf8")));
}

function getComparison(slug: string): Comparison | undefined {
  const filePath = path.join(comparisonsDir, `${slug}.json`);
  if (!fs.existsSync(filePath)) return undefined;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export async function generateStaticParams() {
  return getAllComparisons().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: ComparePageProps): Promise<Metadata> {
  const comparison = getComparison(params.slug);
  if (!comparison) return {};

  return {
    title: comparison.metaTitle,
    description: comparison.metaDescription,
    alternates: {
      canonical: `https://bestportwine.com/compare/${comparison.slug}`,
    },
  };
}

export default function ComparePage({ params }: ComparePageProps) {
  const comparison = getComparison(params.slug);
  if (!comparison) notFound();

  return (
    <div style={{ minHeight: "100vh" }}>
      <div
        style={{
          padding: "var(--space-3xl) 0",
          background:
            "linear-gradient(135deg, var(--charcoal), var(--burgundy) 50%, var(--charcoal))",
        }}
      >
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Compare", href: `/compare/${comparison.slug}` },
              { label: comparison.title, href: `/compare/${comparison.slug}` },
            ]}
          />
          <AnimatedSection>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-5xl)",
                fontWeight: 700,
                color: "var(--cream)",
                marginBottom: "var(--space-md)",
              }}
            >
              {comparison.title}
            </h1>
          </AnimatedSection>
        </div>
      </div>

      <div
        className="container"
        style={{ padding: "var(--space-3xl) var(--space-xl)", maxWidth: "var(--max-width)", margin: "0 auto" }}
      >
        <AnimatedSection>
          <div
            dangerouslySetInnerHTML={{ __html: comparison.introduction }}
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
              lineHeight: 1.8,
              marginBottom: "var(--space-3xl)",
              maxWidth: 800,
            }}
          />
        </AnimatedSection>

        <AnimatedSection>
          <WineComparison
            items={comparison.items}
            criteria={comparison.criteria}
          />
        </AnimatedSection>

        <AnimatedSection>
          <div
            style={{
              marginTop: "var(--space-3xl)",
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
              lineHeight: 1.8,
              maxWidth: 800,
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-3xl)",
                fontWeight: 600,
                color: "var(--cream)",
                marginBottom: "var(--space-lg)",
              }}
            >
              The Verdict
            </h2>
            <div dangerouslySetInnerHTML={{ __html: comparison.verdict }} />
          </div>
        </AnimatedSection>

        {comparison.faq && comparison.faq.length > 0 && (
          <div style={{ marginTop: "var(--space-3xl)" }}>
            <FAQ faqs={comparison.faq} />
          </div>
        )}
      </div>
    </div>
  );
}
