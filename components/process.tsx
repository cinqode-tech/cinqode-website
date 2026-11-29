import { processSteps } from '@/lib/site-data';

export function Process() {
  return (
    <section aria-labelledby="process-heading" className="section shell">
      <div className="section-head">
        <h2 id="process-heading">How a project runs.</h2>
        <p>No hand-offs between agencies. The same team stays on it from the first call.</p>
      </div>
      <ol className="process">
        {processSteps.map((step, index) => (
          <li key={step.title}>
            <span className="mono">Step {index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
