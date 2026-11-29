import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'Page not found — Cinqode',
  description: 'This page does not exist. Head back to the Cinqode home page or browse our services.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="shell">
          <header className="page-head">
            <p className="mono">Error 404</p>
            <h1>This page <span>isn&apos;t here.</span></h1>
            <p className="page-head-lead">The link may be old, or the address may have a typo. Try the home page or our services instead.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/">Back to home <ArrowRight aria-hidden="true" size={16} /></Link>
              <Link className="btn" href="/services">Browse services</Link>
            </div>
          </header>
        </section>
      </main>
      <Footer />
    </>
  );
}
