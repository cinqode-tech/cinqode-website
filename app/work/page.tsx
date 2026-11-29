import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ContactCta } from '@/components/contact-cta';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/seo';
import { caseStudies } from '@/lib/work-data';

export const metadata = pageMetadata({
  title: 'Work — Cinqode',
  description: 'Selected Cinqode projects: what we built, how we approached it, and what changed.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="shell">
          <header className="page-head">
            <p className="mono">Work</p>
            <h1>Projects we have shipped.</h1>
            <p className="page-head-lead">
              Each case study covers the problem, how we approached it, and the result. Client names are withheld where
              the work is confidential.
            </p>
          </header>
          <div className="work-list">
            {caseStudies.map((study) => (
              <Link className="work-card" href={`/work/${study.slug}`} key={study.slug}>
                <span className="mono">
                  {study.category}
                  {study.sample ? <> · <span className="sample-badge">Sample</span></> : null}
                </span>
                <h2>{study.title}</h2>
                <p>{study.summary}</p>
                <span aria-hidden="true" className="row-arrow"><ArrowRight size={18} /></span>
              </Link>
            ))}
          </div>
        </section>
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
