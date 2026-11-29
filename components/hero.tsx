import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { HeroRing } from './hero-ring';
import { TorchLight } from './torch-light';

export function Hero() {
  return (
    <section className="hero shell" id="home" tabIndex={-1}>
      <TorchLight />
      <div className="hero-copy">
        <p className="pill mono"><i aria-hidden="true" />We code. You grow.</p>
        <h1>Five crafts.<br />One team.<br /><em>Shipped.</em></h1>
        <p className="hero-lead">
          Cinqode brings AI, web and mobile, infrastructure, design and support under one roof, so the people who
          plan your product are the people who build and run it.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="#services">Explore services <ArrowRight aria-hidden="true" size={16} /></Link>
          <Link className="btn" href="/contact">Start a project</Link>
        </div>
      </div>
      <HeroRing />
    </section>
  );
}
