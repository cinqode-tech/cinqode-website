'use client';

import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { disciplines } from '@/lib/site-data';
import { createParticleMorph, type MorphShape, type ParticleMorph } from '@/lib/particle-morph';

// Sequence: logo, each discipline name, then back to the logo (the loop starts and ends on it).
const SHAPES: MorphShape[] = [
  { kind: 'logo' },
  ...disciplines.map((discipline): MorphShape => ({
    kind: 'text',
    lines: discipline.title.includes(' & ')
      ? discipline.title.split(' & ').map((part, i, all) => (i < all.length - 1 ? `${part} &` : part))
      : [discipline.title],
  })),
];

/**
 * Hero particle field: particles gather into the Cinqode logo, burst apart, then spell
 * each discipline in turn before returning to the logo. Chips jump to a discipline.
 */
export function HeroRing() {
  const [shape, setShape] = useState(0);
  const [ready, setReady] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const morphRef = useRef<ParticleMorph | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!canvasRef.current || !stageRef.current) return undefined;
    createParticleMorph({
      canvas: canvasRef.current,
      stage: stageRef.current,
      logoSrc: '/brand/cinqode-icon.png',
      shapes: SHAPES,
      reduceMotion,
      onShape: (index) => { if (!cancelled) setShape(index); },
    }).then((morph) => {
      if (cancelled) { morph?.dispose(); return; }
      if (!morph) return;
      morphRef.current = morph;
      setReady(true);
    }).catch(() => { /* leave the static caption */ });
    return () => {
      cancelled = true;
      morphRef.current?.dispose();
      morphRef.current = null;
    };
  }, [reduceMotion]);

  const discipline = shape > 0 ? disciplines[shape - 1] : null;

  return (
    <div className={`hero-ring${ready ? ' is-ready' : ''}`} data-testid="hero-ring">
      <div className="ring-stage" ref={stageRef}>
        <canvas aria-hidden="true" ref={canvasRef} />
      </div>
      <div className="ring-caption">
        <span className="mono">
          {discipline ? `${String(shape).padStart(2, '0')} / ${String(disciplines.length).padStart(2, '0')}` : 'Cinqode'}
        </span>
        <p className="ring-title">{discipline ? discipline.title : 'Five crafts, one team'}</p>
        <p>{discipline ? discipline.description : 'AI, web and mobile, cloud, design and support under one roof.'}</p>
      </div>
      <div aria-label="Our five disciplines" className="ring-chips" role="group">
        {disciplines.map((item, index) => (
          <button
            aria-pressed={shape === index + 1}
            key={item.title}
            onClick={() => morphRef.current?.show(index + 1)}
            type="button"
          >
            {item.title}
          </button>
        ))}
      </div>
    </div>
  );
}
