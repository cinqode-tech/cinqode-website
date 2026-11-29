import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactCta } from '@/components/contact-cta';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/seo';
import { caseStudies, getCaseStudy } from '@/lib/work-data';

export const dynamicParams = false;

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  // Sample case studies are kept out of search results until replaced with real projects.
  return pageMetadata({ title: `${study.title} — Cinqode`, description: study.summary, path: `/work/${study.slug}`, noIndex: study.sample });
}

const flow = [
  'Question arrives on the website chat',
  'Relevant policy and order data retrieved',
  'Answer written with its source shown',
  'Hand-off to staff when confidence is low',
];

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const next = caseStudies.length > 1 ? caseStudies[(index + 1) % caseStudies.length] : null;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <article className="shell">
          <nav aria-label="Breadcrumb" className="case-crumb mono">
            <Link href="/work">Work</Link> / <span>{study.category}</span>
            {study.sample ? <span className="sample-badge">Sample case study</span> : null}
          </nav>
          <header className="case-head">
            <h1>{study.title}</h1>
            <p>{study.summary}</p>
          </header>
          <dl className="case-meta">
            <div><dt className="mono">Client</dt><dd>{study.client}</dd></div>
            <div><dt className="mono">Services</dt><dd>{study.services}</dd></div>
            <div><dt className="mono">Team</dt><dd>{study.team}</dd></div>
            <div><dt className="mono">Status</dt><dd className="case-live">● {study.status}</dd></div>
          </dl>

          <figure className="case-shot">
            <div aria-label="Example conversation" className="case-chat" role="img">
              <span className="msg msg-user">Where is my order? It was due Tuesday.</span>
              <span className="msg msg-bot">It left the warehouse on Monday and is with the courier. Expected delivery is tomorrow before 6 pm.</span>
              <span className="msg-src">Source: order system · courier tracking</span>
              <span className="msg msg-user">Can I return it if it doesn&apos;t fit?</span>
              <span className="msg msg-bot">Yes, within 14 days of delivery. I can start the return now or connect you to a person.</span>
              <span className="msg-src">Source: returns policy</span>
            </div>
            <ol aria-label="How a question is handled" className="case-flow">
              {flow.map((step, i) => <li key={step}><b>{String(i + 1).padStart(2, '0')}</b>{step}</li>)}
            </ol>
            <figcaption>Illustration of the flow. Replace with a real screenshot of the finished product.</figcaption>
          </figure>

          <section className="case-section">
            <h2>Overview</h2>
            <p className="case-lead">{study.overview}</p>
          </section>

          <section className="case-section">
            <h2>Approach</h2>
            <ol className="case-steps">
              {study.approach.map((step, i) => (
                <li key={step.title}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="case-section">
            <h2>Outcome</h2>
            <div>
              <dl className="case-results">
                {study.outcomes.map((outcome) => (
                  <div className={outcome.value ? undefined : 'is-empty'} key={outcome.label}>
                    <dd>{outcome.value || '—'}</dd>
                    <dt className="mono">{outcome.label}</dt>
                  </div>
                ))}
              </dl>
              <p className="mono">Technologies</p>
              <ul className="case-stack">
                {study.stack.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              {study.sample ? (
                <p className="case-note">This is a sample layout. Project details and outcomes are placeholders until replaced with a real project.</p>
              ) : null}
            </div>
          </section>

          {next ? (
            <Link className="service-more-link" href={`/work/${next.slug}`} style={{ marginTop: 64 }}>
              Next project: {next.title}
              <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </article>
        <ContactCta
          action="Start a conversation"
          text="Tell us what your team repeats every day and which tools it lives in. We will tell you plainly whether automation helps."
          title="Have a similar problem?"
        />
      </main>
      <Footer />
    </>
  );
}
