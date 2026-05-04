import { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { AnimatedSection } from "@/components/AnimatedSection/AnimatedSection";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About — How We Review & Rate Port Wine",
  description:
    "Learn about our methodology for reviewing and rating port wine. Independent, expert analysis based on blind tasting, value assessment, and decades of port wine knowledge.",
  alternates: {
    canonical: "https://bestportwine.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <AnimatedSection>
            <h1 className={styles.title}>About bestportwine.com</h1>
            <p className={styles.subtitle}>
              Independent, expert reviews to help you find the perfect bottle of
              port wine. No paid placements. No bias. Just honest assessments.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className={styles.body}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
          ]}
        />

        <AnimatedSection>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Mission</h2>
            <p className={styles.text}>
              Port wine is one of the world&apos;s greatest and most
              underappreciated wine styles. For centuries, the producers of the
              Douro Valley have crafted wines of extraordinary depth, complexity,
              and longevity — yet many wine drinkers remain unfamiliar with what
              port has to offer.
            </p>
            <p className={styles.text}>
              We created bestportwine.com to change that. Our goal is to be the
              most comprehensive, trustworthy, and accessible resource for
              anyone exploring port wine — from curious beginners to seasoned
              collectors. Every review is based on actual tasting, every
              recommendation earned through quality, and every guide written to
              genuinely help you enjoy port more.
            </p>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Rating Methodology</h2>
            <p className={styles.text}>
              We rate wines on a 100-point scale, evaluating across four
              dimensions. Our ratings are absolute — a 92-point ruby is judged by
              the same standard as a 92-point vintage port.
            </p>

            <div className={styles.methodGrid}>
              <div className={styles.methodCard}>
                <span className={styles.methodNumber}>01</span>
                <h3 className={styles.methodTitle}>Quality</h3>
                <p className={styles.methodText}>
                  Balance, complexity, intensity, and finesse. Is this wine well
                  made? Does it express its style authentically?
                </p>
              </div>
              <div className={styles.methodCard}>
                <span className={styles.methodNumber}>02</span>
                <h3 className={styles.methodTitle}>Character</h3>
                <p className={styles.methodText}>
                  Distinctiveness, typicity, and memorability. Does this wine
                  have personality? Does it represent its producer and region?
                </p>
              </div>
              <div className={styles.methodCard}>
                <span className={styles.methodNumber}>03</span>
                <h3 className={styles.methodTitle}>Value</h3>
                <p className={styles.methodText}>
                  Price-to-quality ratio. Is this wine worth what it costs? Would
                  we buy it ourselves? Quality per dollar matters.
                </p>
              </div>
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Editorial Independence</h2>
            <p className={styles.text}>
              Our reviews are editorially independent. No producer or retailer
              can pay for a review, influence a rating, or guarantee placement
              on the site. We purchase all wines ourselves or taste them through
              standard industry samples available to all critics.
            </p>

            <div className={styles.disclosure}>
              <h3 className={styles.disclosureTitle}>Affiliate Disclosure</h3>
              <p className={styles.disclosureText}>
                bestportwine.com participates in affiliate programs with
                Wine.com, Vivino, Amazon, and other retailers. When you click a
                &quot;Buy Now&quot; link and make a purchase, we may earn a small
                commission at no extra cost to you. This revenue helps us
                maintain the site and continue providing free reviews and guides.
                Affiliate relationships never influence our ratings or
                recommendations.
              </p>
            </div>
          </section>
        </AnimatedSection>
      </div>
    </div>
  );
}
