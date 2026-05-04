import Link from "next/link";
import { generateBreadcrumbSchema } from "@/lib/schema";
import styles from "./Breadcrumbs.module.css";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const schemaItems = items.map((item) => ({
    name: item.label,
    url: `https://bestportwine.com${item.href}`,
  }));

  const schema = generateBreadcrumbSchema(schemaItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
        {items.map((item, index) => (
          <span key={item.href}>
            {index > 0 && <span className={styles.separator}>/</span>}
            {index === items.length - 1 ? (
              <span className={styles.current}> {item.label}</span>
            ) : (
              <Link href={item.href} className={styles.link}>
                {" "}
                {item.label}{" "}
              </Link>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
