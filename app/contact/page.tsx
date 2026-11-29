import Link from 'next/link';
import { ArrowRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact — Cinqode',
  description: 'Tell us what you are working on and we will come back with a clear plan and a quote.',
  path: '/contact',
});

const details = [
  { icon: Mail, label: 'Email', lines: ['hello@cinqode.com'], href: 'mailto:hello@cinqode.com' },
  { icon: Phone, label: 'Phone / WhatsApp', lines: ['+92 300 1234567'], href: 'tel:+923001234567' },
  { icon: MapPin, label: 'Location', lines: ['Lahore, Pakistan'] },
  { icon: Clock, label: 'Availability', lines: ['Mon – Sat', '9:00 AM – 7:00 PM'] },
];

const assurances = ['Free Consultation', 'Project Guidance', 'Technology Suggestions', 'No Obligation'];

export default function ContactPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <div className="shell">
          <header className="page-head">
            <p className="mono">Get in touch</p>
            <h1>Have an Idea? <span>Let&apos;s Make It Real.</span></h1>
            <p className="page-head-lead">
              Tell us what you&apos;re working on, what you&apos;re trying to solve, or even just what you&apos;re
              thinking about. We&apos;ll figure out the technology together.
            </p>
          </header>

          <div className="contact-grid">
            <section aria-labelledby="contact-details-heading" className="contact-card">
              <p className="mono">Contact information</p>
              <h2 id="contact-details-heading">Start a Conversation</h2>
              <p className="contact-info-copy">
                Choose the best way to reach us, or fill out the form and we&apos;ll get back to you as soon as possible.
              </p>
              <ul className="contact-details">
                {details.map(({ icon: Icon, label, lines, href }) => (
                  <li className="contact-detail" key={label}>
                    <span aria-hidden="true" className="contact-detail-icon"><Icon size={18} strokeWidth={1.8} /></span>
                    <div>
                      <p className="contact-detail-label">{label}</p>
                      <p className="contact-detail-value">
                        {lines.map((line, index) => (
                          <span key={line}>
                            {index > 0 ? <br /> : null}
                            {href && index === 0 ? <a href={href}>{line}</a> : line}
                          </span>
                        ))}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Send us a message" className="contact-card">
              <ContactForm />
            </section>
          </div>

          <section aria-labelledby="contact-banner-heading" className="contact-banner">
            <div>
              <p className="mono">Not sure where to start?</p>
              <h2 id="contact-banner-heading">You Don&apos;t Need a Complete Plan.</h2>
              <p>
                Have an idea but don&apos;t know what technology you need? That&apos;s okay. Tell us what you&apos;re
                trying to accomplish and we&apos;ll help you find the right approach.
              </p>
              <Link className="btn btn-primary" href="#contact-form">Talk to Cinqode <ArrowRight aria-hidden="true" size={16} /></Link>
            </div>
            <ul className="contact-banner-list">
              {assurances.map((item) => (
                <li key={item}><Check aria-hidden="true" size={18} strokeWidth={2.4} />{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
