import styles from "./Hero.module.css";

interface HeroProps {
  totalPrompts: number;
}

export function Hero({ totalPrompts }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.label}>ChatPT Atlas</div>
      <h1>
        Prompt playbooks for product teams building with intelligence.
      </h1>
      <p>
        A curated atlas of templates engineered for rapid product discovery,
        strategy, and growth. Browse by stage, tone, or outcome to ship
        with clarity.
      </p>
      <div className={styles.metrics}>
        <Metric
          label="Use cases"
          value={totalPrompts.toString().padStart(2, "0")}
          subtitle="curated pathways"
        />
        <Metric label="Team-ready" value="Instant" subtitle="copy experience" />
        <Metric
          label="Updated"
          value="Weekly"
          subtitle="fresh prompts & variants"
        />
      </div>
    </section>
  );
}

interface MetricProps {
  label: string;
  value: string;
  subtitle: string;
}

function Metric({ label, value, subtitle }: MetricProps) {
  return (
    <div className={styles.metric}>
      <span className={styles.metricLabel}>{label}</span>
      <span className={styles.metricValue}>{value}</span>
      <span className={styles.metricSubtitle}>{subtitle}</span>
    </div>
  );
}
