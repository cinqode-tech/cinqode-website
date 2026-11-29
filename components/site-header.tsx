'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navLinks } from '@/lib/site-data';
import { ThemeToggle } from './theme-toggle';

export function BrandMark() {
  return (
    <>
      <Image alt="Cinqode" className="brand-mark brand-mark-light" height={689} priority src="/brand/cinqode-wordmark.png" width={3671} />
      <Image alt="Cinqode" className="brand-mark brand-mark-dark" height={689} priority src="/brand/cinqode-wordmark-dark.png" width={3671} />
    </>
  );
}

function isCurrent(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Collapse into the floating pill once the page scrolls, and track reading progress.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      setStuck(root.scrollTop > 40);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? root.scrollTop / max : 0})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <>
      <div aria-hidden="true" className="scroll-progress" ref={progressRef} />
      <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
        <div className="shell header-inner">
          <Link className="brand-link" href="/" aria-label="Cinqode home"><BrandMark /></Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map(({ label, href }) => (
              <Link aria-current={isCurrent(pathname, href) ? 'page' : undefined} href={href} key={label}>{label}</Link>
            ))}
          </nav>
          <div className="header-actions">
            <ThemeToggle />
            <Link className="btn btn-primary talk-button" href="/contact">Let&apos;s talk <ArrowUpRight aria-hidden="true" size={15} /></Link>
            <button
              ref={buttonRef}
              className="icon-button menu-button"
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
            </button>
          </div>
        </div>
        <nav className="mobile-nav" hidden={!open} id="mobile-navigation" aria-label="Mobile navigation">
          {navLinks.map(({ label, href }) => (
            <Link aria-current={isCurrent(pathname, href) ? 'page' : undefined} href={href} key={label} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link className="btn btn-primary" href="/contact" onClick={() => setOpen(false)}>Let&apos;s talk <ArrowUpRight aria-hidden="true" size={16} /></Link>
        </nav>
      </header>
    </>
  );
}
