import styles from "./BuyButton.module.css";

const RETAILER_NAMES: { [key: string]: string } = {
  winecom: "Wine.com",
  vivino: "Vivino",
  amazon: "Amazon",
  totalwine: "Total Wine",
};

interface BuyButtonProps {
  affiliateLinks: {
    [retailer: string]: { url: string; price: number | null };
  };
}

export function BuyButton({ affiliateLinks }: BuyButtonProps) {
  const links = Object.entries(affiliateLinks).filter(
    ([, data]) => data.url && data.url.length > 0
  );

  if (links.length === 0) return null;

  return (
    <div className={styles.container}>
      <span className={styles.heading}>Where to Buy</span>
      {links.map(([retailer, data]) => (
        <a
          key={retailer}
          href={data.url}
          target="_blank"
          rel="nofollow sponsored noopener"
          className={styles.link}
        >
          <div className={styles.retailer}>
            <span className={styles.retailerName}>
              {RETAILER_NAMES[retailer] || retailer}
            </span>
            {data.price && (
              <span className={styles.retailerPrice}>
                ${data.price.toFixed(2)}
              </span>
            )}
          </div>
          <span className={styles.buyText}>Buy Now</span>
        </a>
      ))}
    </div>
  );
}
