import { ContactCta } from '@/components/contact-cta';
import { Footer } from '@/components/footer';
import { ServiceGrid } from '@/components/service-grid';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/seo';
import { services } from '@/lib/services-data';

export const metadata = pageMetadata({
  title: 'Services — Cinqode',
  description: 'Explore the full range of digital product, development, and support services Cinqode offers.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="shell">
          <header className="page-head">
            <p className="mono">Services · {services.length}</p>
            <h1>Everything we build and run.</h1>
            <p className="page-head-lead">
              From AI-powered products to day-to-day infrastructure. Open a service to see what it covers and what you get.
            </p>
          </header>
          <ServiceGrid />
        </section>
        <ContactCta action="Ask us" text="Describe the problem. We will tell you what fits and what does not." title="Not sure which one?" />
      </main>
      <Footer />
    </>
  );
}
