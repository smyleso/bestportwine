import styles from "./WineComparison.module.css";

interface ComparisonCriteria {
  name: string;
  values: { [key: string]: string };
}

interface WineComparisonProps {
  items: string[];
  criteria: ComparisonCriteria[];
}

export function WineComparison({ items, criteria }: WineComparisonProps) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Criteria</th>
          {items.map((item) => (
            <th key={item}>{item}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {criteria.map((criterion) => (
          <tr key={criterion.name}>
            <td className={styles.criteriaName}>{criterion.name}</td>
            {items.map((item) => (
              <td key={item}>{criterion.values[item] || "—"}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
