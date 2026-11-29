'use client';

import { useEffect, useRef } from 'react';

/**
 * Pointer-following "torch" behind the parent section: a soft blue light that
 * reveals a grid under the pointer. Sits behind the content, so text always stays readable.
 * Drifts slowly on its own while the pointer is elsewhere; holds still for reduced motion.
 */
export function TorchLight() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const host = layer?.parentElement;
    if (!layer || !host) return undefined;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetX = 0;
    let targetY = 0;
    let x = -1;
    let y = -1;
    let inside = false;
    let visible = true;
    let frame = 0;
    let time = 0;
    let last = performance.now();

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const box = layer.getBoundingClientRect();
      targetX = event.clientX - box.left;
      targetY = event.clientY - box.top;
      inside = true;
    };
    const onLeave = () => { inside = false; };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);

    const observer = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; });
    observer.observe(layer);

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      time += dt;
      const { width, height } = layer.getBoundingClientRect();
      if (!inside) {
        const drift = still ? 0 : 1;
        // Rest over the headline side, sweeping gently.
        targetX = width * (0.3 + Math.cos(time * 0.35) * 0.12 * drift);
        targetY = height * (0.45 + Math.sin(time * 0.5) * 0.12 * drift);
      }
      if (x < 0) { x = targetX; y = targetY; }
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      layer.style.setProperty('--x', `${x.toFixed(1)}px`);
      layer.style.setProperty('--y', `${y.toFixed(1)}px`);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="torch" ref={layerRef}>
      <div className="torch-grid" />
      <div className="torch-halo" />
      <div className="torch-lit" />
      <div className="torch-shade" />
    </div>
  );
}
