import Link from 'next/link';
import { ArrowRight, Cpu, CodeXml, Handshake, Palette, PenTool, Server, Sparkles, Target } from 'lucide-react';
import { ContactCta } from '@/components/contact-cta';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About — Cinqode',
  description: 'Four minds, one vision: the team behind Cinqode and how we build digital solutions that matter.',
  path: '/about',
});

const skills = [
  { icon: Cpu, label: 'AI & Automation' },
  { icon: CodeXml, label: 'Development' },
  { icon: PenTool, label: 'Design & Creative' },
  { icon: Server, label: 'Infrastructure' },
];

const milestones = [
  { title: 'The Idea', description: 'Four people with different backgrounds came together with one goal: build technology that solves real problems.' },
  { title: 'Cinqode Begins', description: 'We started Cinqode to bring development, AI, infrastructure and creative services under one team.' },
  { title: 'Building Together', description: 'From websites and applications to AI systems and server infrastructure, we started turning ideas into real products.' },
  { title: "What's Next", description: 'Our goal is to continue building smarter, scalable solutions for businesses around the world.' },
];

const founders = [
  {
    name: 'Zaid Iqbal',
    role: 'Co-Founder · AI & Software',
    bio: 'Focused on AI systems, LLM applications, MCP, RAG and intelligent automation.',
    socials: ['LinkedIn', 'GitHub', 'X'],
  },
  {
    name: 'Hashim Irfan',
    role: 'Co-Founder · Business Analyst & Development',
    bio: 'Focused on understanding business requirements, designing effective solutions, and developing scalable digital products that align technology with business goals.',
    socials: ['LinkedIn', 'GitHub', 'X'],
  },
  {
    name: 'Ahmed Affaq',
    role: 'Co-Founder · Web & Product',
    bio: 'Focused on web applications, product development and scalable digital experiences.',
    socials: ['LinkedIn', 'GitHub', 'X'],
  },
  {
    name: 'Usman Manzoor',
    role: 'Co-Founder · WordPress, Design & Creative',
    bio: 'Focused on branding, graphic design, video editing, creative direction and WordPress sites.',
    socials: ['LinkedIn', 'Instagram', 'X'],
  },
];

const differentiators = [
  { icon: Sparkles, title: 'AI First', description: 'We explore AI where it can genuinely improve a product or workflow.' },
  { icon: Target, title: 'Built Around Your Business', description: "We don't force every client into the same solution." },
  { icon: Palette, title: 'Technology + Creativity', description: 'Development and design work together, not separately.' },
  { icon: Handshake, title: 'Long-Term Partnership', description: "We're here after launch for support, maintenance and growth." },
];

function initials(name: string) {
  return name.split(' ').map((part) => part[0]).join('');
}

export default function AboutPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <div className="shell">
          <header className="page-head about-hero">
            <div>
              <p className="mono">About Cinqode</p>
              <h1>Four Minds.<br /><span>One Vision.</span></h1>
              <p className="page-head-lead">
                We&apos;re a team of four, united by a shared passion for technology, creativity and solving real-world
                problems. Together, we build digital solutions that help businesses grow, scale and stay ahead.
              </p>
              <Link className="btn btn-primary" href="#team">Meet Our Team <ArrowRight aria-hidden="true" size={16} /></Link>
            </div>
            <div className="about-skills">
              <p className="mono">Different skills. Same goal.</p>
              <ul className="about-skills-grid">
                {skills.map(({ icon: Icon, label }) => (
                  <li key={label}>
                    <span aria-hidden="true" className="about-skill-icon"><Icon size={18} strokeWidth={1.8} /></span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          <section aria-labelledby="about-story-heading" className="section">
            <div className="section-head">
              <h2 id="about-story-heading">How It All Started</h2>
              <p>
                Cinqode began with four people, each bringing different skills and experience. What started as a shared
                idea became a focused mission: build smart, scalable and future-ready digital solutions.
              </p>
            </div>
            <ol className="about-timeline">
              {milestones.map((milestone, index) => (
                <li key={milestone.title}>
                  <span aria-hidden="true" className="mono">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="about-team-heading" className="section" id="team" tabIndex={-1}>
            <div className="section-head">
              <h2 id="about-team-heading">Meet the Founders</h2>
              <p>Four different minds. One shared mission.</p>
            </div>
            <ul className="about-founders">
              {founders.map((founder) => (
                <li className="about-founder" key={founder.name}>
                  <span aria-hidden="true" className="about-founder-photo">{initials(founder.name)}</span>
                  <h3>{founder.name}</h3>
                  <p className="about-founder-role">{founder.role}</p>
                  <p className="about-founder-bio">{founder.bio}</p>
                  <ul aria-label={`${founder.name} links`} className="about-founder-socials">
                    {founder.socials.map((social) => (
                      <li key={social}><a aria-label={`${founder.name} on ${social}`} href="#">{social}</a></li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="about-different-heading" className="section">
            <div className="section-head">
              <h2 id="about-different-heading">What Makes Cinqode Different?</h2>
              <p>
                We don&apos;t just build what&apos;s asked. We think about what&apos;s possible, combining technical
                expertise, creative thinking and a strong focus on your business goals.
              </p>
            </div>
            <div className="about-different">
              {differentiators.map(({ icon: Icon, title, description }) => (
                <article className="about-different-item" key={title}>
                  <Icon aria-hidden="true" className="about-different-icon" size={22} strokeWidth={1.8} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
        <ContactCta
          action="Start a project"
          text="We didn't start Cinqode just to build software. We started it to build solutions that matter."
          title="Work with us."
        />
      </main>
      <Footer />
    </>
  );
}
