import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type ContactCtaProps = { title?: string; text?: string; action?: string; href?: string };

export function ContactCta({
  title = 'Ready to build something?',
  text = 'Tell us what you are working on. A founder reads every message.',
  action = 'Get started',
  href = '/contact',
}: ContactCtaProps) {
  return (
    <section aria-labelledby="cta-heading" className="cta-band shell" id="contact" tabIndex={-1}>
      <svg aria-hidden="true" className="cta-band-mark" viewBox="0 0 40 40">
        <circle cx="20" cy="20" fill="none" r="14" stroke="currentColor" strokeDasharray="70 18" strokeWidth="5" />
      </svg>
      <div>
        <h2 id="cta-heading">{title}</h2>
        <p>{text}</p>
      </div>
      <Link className="btn" href={href}>{action} <ArrowRight aria-hidden="true" size={16} /></Link>
    </section>
  );
}
