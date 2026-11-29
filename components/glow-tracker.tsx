'use client';

import { useEffect } from 'react';

/** Cards whose borders catch the pointer's light. */
export const GLOW_SELECTOR = [
  '.process li',
  '.service-feature',
  '.service-more-link',
  '.about-skills',
  '.about-founder',
  '.about-different-item',
  '.contact-card',
  '.contact-banner-list li',
  '.work-card',
  '.case-results > div',
].join(',');

/**
 * One page-wide listener that gives every glow card its pointer position (--mx/--my),
 * so neighbouring cards light up too. Mouse only; touch screens keep the plain borders.
 */
export function GlowTracker() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return undefined;
    let frame = 0;
    let px = 0;
    let py = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      document.querySelectorAll<HTMLElement>(GLOW_SELECTOR).forEach((card) => {
        const box = card.getBoundingClientRect();
        if (box.bottom < -200 || box.top > height + 200) return;
        card.style.setProperty('--mx', `${(px - box.left).toFixed(0)}px`);
        card.style.setProperty('--my', `${(py - box.top).toFixed(0)}px`);
      });
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      px = event.clientX;
      py = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return null;
}
