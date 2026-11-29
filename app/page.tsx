import { ContactCta } from '@/components/contact-cta';
import { Footer } from '@/components/footer';
import { Hero } from '@/components/hero';
import { Process } from '@/components/process';
import { Services } from '@/components/services';
import { SiteHeader } from '@/components/site-header';
import { Stats } from '@/components/stats';
import { pageMetadata, SITE_DESCRIPTION } from '@/lib/seo';
import { services } from '@/lib/services-data';

export const metadata = pageMetadata({
  title: 'Cinqode — Digital Product Engineering',
  description: SITE_DESCRIPTION,
  path: '/',
});

// Stats row is hidden for now. Set to true to bring it back (numbers live in lib/site-data.ts).
const SHOW_STATS = false;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        {SHOW_STATS ? <Stats /> : null}
        <Services items={services.slice(0, 5)} />
        <Process />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
