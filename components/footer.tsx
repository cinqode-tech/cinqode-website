import Link from 'next/link';
import { navLinks } from '@/lib/site-data';
import { EmbossedWordmark } from './embossed-wordmark';
import { GitHubIcon, LinkedInIcon, XIcon } from './social-icons';
import { BrandMark } from './site-header';

const socials = [
  { label: 'LinkedIn', Icon: LinkedInIcon, href: '#' },
  { label: 'GitHub', Icon: GitHubIcon, href: '#' },
  { label: 'X', Icon: XIcon, href: '#' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <Link className="brand-link" href="/" aria-label="Cinqode home"><BrandMark /></Link>
        <nav aria-label="Footer navigation" className="footer-nav">
          {navLinks.filter(({ href }) => href !== '/').map(({ label, href }) => <Link href={href} key={label}>{label}</Link>)}
        </nav>
        <ul aria-label="Cinqode social profiles" className="footer-socials">
          {socials.map(({ label, Icon, href }) => (
            <li key={label}><a href={href} aria-label={`Cinqode on ${label}`}><Icon size={16} /></a></li>
          ))}
        </ul>
      </div>
      <div className="shell footer-legal mono">
        <span>© {new Date().getFullYear()} Cinqode · We code. You grow.</span>
        <span>Client names are withheld where work is under confidentiality.</span>
      </div>
      <EmbossedWordmark />
    </footer>
  );
}
