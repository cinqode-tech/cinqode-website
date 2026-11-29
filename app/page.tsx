import { ContactCta } from '@/components/contact-cta';
import { Footer } from '@/components/footer';
import { Hero } from '@/components/hero';
import { Process } from '@/components/process';
import { Services } from '@/components/services';
import { SiteHeader } from '@/components/site-header';
import { Stats } from '@/components/stats';
import { services } from '@/lib/services-data';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Stats />
        <Services items={services.slice(0, 5)} />
        <Process />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
