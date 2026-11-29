import { stats } from '@/lib/site-data';

export function Stats() {
  return (
    <section aria-labelledby="stats-heading" className="stats shell">
      <h2 className="sr-only" id="stats-heading">Our impact</h2>
      <dl className="ledger">
        {stats.map(({ value, label }) => (
          <div key={label}>
            <dd>{value}</dd>
            <dt className="mono">{label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
