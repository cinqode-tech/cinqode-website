/**
 * Canvas particle field that morphs between shapes: the Cinqode logo mark and each
 * discipline name. Between shapes the particles burst apart, drift, then gather again.
 */

export type MorphShape = { kind: 'logo' } | { kind: 'text'; lines: string[] };

type Target = { x: number; y: number; tone: 0 | 1 };

type Particle = {
  x: number; y: number; vx: number; vy: number;
  tx: number; ty: number; tone: 0 | 1;
  /** true when the particle has a place in the current shape; false = ambient dust */
  placed: boolean;
  size: number; seed: number;
  /** Where the particle drifts to while scattered: a point inside a round cloud. */
  cx: number; cy: number;
};

type MorphOptions = {
  canvas: HTMLCanvasElement;
  stage: HTMLElement;
  logoSrc: string;
  shapes: MorphShape[];
  reduceMotion: boolean;
  /** Called whenever a new shape starts forming. */
  onShape: (index: number) => void;
};

export type ParticleMorph = { show: (index: number, hold?: number) => void; dispose: () => void };

const FORM_MS = 1300;
const HOLD_MS = 1900;
const LOGO_HOLD_MS = 2600;
const SCATTER_MS = 850;

function readColor(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export async function createParticleMorph(options: MorphOptions): Promise<ParticleMorph | null> {
  const { canvas, stage, shapes, reduceMotion, onShape } = options;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const logo = await new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = options.logoSrc;
  });
  const display = getComputedStyle(document.documentElement).getPropertyValue('--font-display').trim() || 'sans-serif';
  // Canvas text only uses a web font once that exact weight is loaded.
  try { await Promise.race([document.fonts.load(`800 100px ${display}`), new Promise((r) => setTimeout(r, 2500))]); } catch { /* fall back to the system font */ }
  let colors = { accent: readColor('--accent', '#4a78ff'), fg: readColor('--fg', '#eef2ff') };
  const recolor = () => { colors = { accent: readColor('--accent', '#4a78ff'), fg: readColor('--fg', '#eef2ff') }; };
  const themeObserver = new MutationObserver(recolor);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const scheme = window.matchMedia('(prefers-color-scheme: dark)');
  scheme.addEventListener('change', recolor);

  let width = 0;
  let height = 0;
  let particles: Particle[] = [];
  let targets: Target[][] = [];

  // Draw a shape on an offscreen canvas and sample its filled pixels as particle targets.
  const sample = (shape: MorphShape, limit: number): Target[] => {
    const off = document.createElement('canvas');
    off.width = Math.max(1, Math.round(width));
    off.height = Math.max(1, Math.round(height));
    const g = off.getContext('2d', { willReadFrequently: true });
    if (!g) return [];
    g.clearRect(0, 0, off.width, off.height);

    if (shape.kind === 'logo') {
      if (!logo) return [];
      const size = Math.min(width, height) * 0.68;
      const ratio = logo.naturalWidth / logo.naturalHeight;
      const w = ratio >= 1 ? size : size * ratio;
      const h = ratio >= 1 ? size / ratio : size;
      g.drawImage(logo, (width - w) / 2, (height - h) / 2, w, h);
    } else {
      const lines = shape.lines;
      let fontSize = Math.min(height * (lines.length > 1 ? 0.3 : 0.44), 260);
      const setFont = () => { g.font = `800 ${fontSize}px ${display}`; };
      setFont();
      const widest = () => Math.max(...lines.map((line) => g.measureText(line).width));
      while (widest() > width * 0.9 && fontSize > 12) { fontSize *= 0.94; setFont(); }
      g.fillStyle = '#000';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const lineHeight = fontSize * 0.98;
      const top = height / 2 - ((lines.length - 1) * lineHeight) / 2;
      lines.forEach((line, i) => g.fillText(line, width / 2, top + i * lineHeight));
    }

    const data = g.getImageData(0, 0, off.width, off.height).data;
    // Pick a sampling step so the shape uses almost every particle, whatever its size.
    let filled = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] >= 140) filled += 1;
    const step = Math.max(1.5, Math.sqrt(filled / (limit * 0.96)));
    const found: Target[] = [];
    for (let fy = 0; fy < off.height; fy += step) {
      for (let fx = 0; fx < off.width; fx += step) {
        const x = Math.floor(fx);
        const y = Math.floor(fy);
        const i = (y * off.width + x) * 4;
        if (data[i + 3] < 140) continue;
        // In the logo, the blue tail keeps the accent colour; the dark "C" uses the text colour.
        const bluish = data[i + 2] - data[i] > 40;
        found.push({ x: x + (Math.random() - 0.5) * step * 0.6, y: y + (Math.random() - 0.5) * step * 0.6, tone: shape.kind === 'text' || bluish ? 1 : 0 });
      }
    }
    for (let i = found.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [found[i], found[j]] = [found[j], found[i]];
    }
    return found.slice(0, limit);
  };

  const layout = () => {
    const box = stage.getBoundingClientRect();
    if (!box.width || !box.height) return false;
    width = box.width;
    height = box.height;
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.round(Math.min(2600, Math.max(900, (width * height) / 110)));
    targets = shapes.map((shape) => sample(shape, count));
    if (particles.length !== count) {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height, vx: 0, vy: 0,
        tx: width / 2, ty: height / 2, tone: 1, placed: false,
        size: 1.2 + Math.random() * 1.3, seed: Math.random() * Math.PI * 2,
        cx: width / 2, cy: height / 2,
      }));
    }
    return true;
  };

  const assign = (index: number) => {
    const shape = targets[index] ?? [];
    particles.forEach((p, i) => {
      const t = shape[i];
      if (t) {
        p.tx = t.x; p.ty = t.y; p.tone = t.tone; p.placed = true;
      } else {
        // Spare particles become faint dust orbiting the shape.
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.min(width, height) * (0.4 + Math.random() * 0.1);
        p.tx = width / 2 + Math.cos(angle) * radius;
        p.ty = height / 2 + Math.sin(angle) * radius;
        p.tone = 1; p.placed = false;
      }
    });
  };

  // Burst into a round, swirling cloud that stays well inside the canvas,
  // so the spread never fills (and reveals) the rectangular canvas edges.
  const scatter = () => {
    const centerX = width / 2;
    const centerY = height / 2;
    const cloud = Math.min(width, height) * 0.42;
    particles.forEach((p) => {
      const angle = Math.random() * Math.PI * 2;
      // sqrt keeps the cloud evenly filled; the extra random term softens its rim
      const r = cloud * Math.sqrt(Math.random()) * (0.75 + Math.random() * 0.25);
      p.cx = centerX + Math.cos(angle) * r;
      p.cy = centerY + Math.sin(angle) * r;
      const dx = p.x - centerX;
      const dy = p.y - centerY;
      const d = Math.hypot(dx, dy) || 1;
      const force = 2 + Math.random() * 3;
      p.vx += (dx / d) * force + (Math.random() - 0.5) * 2;
      p.vy += (dy / d) * force + (Math.random() - 0.5) * 2;
    });
  };

  if (!layout()) return null;

  let current = 0;
  let phase: 'form' | 'hold' | 'scatter' = 'form';
  let phaseStart = performance.now();
  let holdFor = 0;
  let queued: number | null = null;

  const begin = (index: number) => {
    current = index;
    assign(index);
    phase = 'form';
    phaseStart = performance.now();
    onShape(index);
  };

  // Start from the logo, already gathered on first paint so the hero is never empty.
  assign(0);
  particles.forEach((p) => { p.x = p.tx; p.y = p.ty; });
  onShape(0);
  phase = 'hold';
  holdFor = 0;

  let pointerX = -9999;
  let pointerY = -9999;
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    const box = canvas.getBoundingClientRect();
    pointerX = event.clientX - box.left;
    pointerY = event.clientY - box.top;
  };
  const onLeave = () => { pointerX = -9999; pointerY = -9999; };
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);

  let resizeTimer = 0;
  const resizeObserver = new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => { if (layout()) assign(current); }, 150);
  });
  resizeObserver.observe(stage);

  let visible = true;
  const visibility = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; });
  visibility.observe(stage);

  const next = () => (current + 1) % shapes.length;

  let frame = 0;
  let last = performance.now();
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const delta = now - last;
    const dt = Math.min(delta / 16.67, 3);
    last = now;
    // While off-screen, push the phase clock forward so the sequence resumes where it paused.
    if (!visible || document.hidden) { phaseStart += delta; return; }

    const elapsed = now - phaseStart;
    if (!reduceMotion) {
      if (phase === 'form' && elapsed > FORM_MS) {
        phase = 'hold'; phaseStart = now; holdFor = shapes[current].kind === 'logo' ? LOGO_HOLD_MS : HOLD_MS;
      } else if (phase === 'hold' && (queued !== null || elapsed > (holdFor || LOGO_HOLD_MS))) {
        phase = 'scatter'; phaseStart = now; scatter();
      } else if (phase === 'scatter' && elapsed > SCATTER_MS) {
        const upcoming = queued ?? next();
        queued = null;
        begin(upcoming);
      }
    }

    // Springs pull towards targets while forming and holding; scattering lets particles fly.
    const pull = phase === 'scatter' ? 0 : phase === 'form' ? 0.012 + Math.min(1, elapsed / FORM_MS) * 0.05 : 0.07;
    const damping = phase === 'scatter' ? 0.94 : 0.82;
    const time = now / 1000;

    ctx.clearRect(0, 0, width, height);
    const buckets: [string, number, Particle[]][] = [
      [colors.fg, 0.92, []], [colors.accent, 1, []], [colors.accent, 0.28, []],
    ];
    const centerX = width / 2;
    const centerY = height / 2;
    for (const p of particles) {
      if (phase === 'scatter') {
        // Drift towards a spot in the round cloud while orbiting the centre.
        p.vx += (p.cx - p.x) * 0.018 * dt;
        p.vy += (p.cy - p.y) * 0.018 * dt;
        const ox = p.x - centerX;
        const oy = p.y - centerY;
        p.vx += -oy * 0.004 * dt;
        p.vy += ox * 0.004 * dt;
      } else {
        p.vx += (p.tx - p.x) * pull * dt;
        p.vy += (p.ty - p.y) * pull * dt;
      }
      if (phase !== 'scatter' && !reduceMotion) {
        p.vx += Math.cos(time * 2 + p.seed) * 0.02 * dt;
        p.vy += Math.sin(time * 2 + p.seed) * 0.02 * dt;
      }
      const dx = p.x - pointerX;
      const dy = p.y - pointerY;
      const d2 = dx * dx + dy * dy;
      if (d2 < 4900) {
        const d = Math.sqrt(d2) || 1;
        const push = (1 - d / 70) * 2.4;
        p.vx += (dx / d) * push * dt;
        p.vy += (dy / d) * push * dt;
      }
      p.vx *= damping ** dt;
      p.vy *= damping ** dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      buckets[!p.placed ? 2 : p.tone === 0 ? 0 : 1][2].push(p);
    }
    for (const [color, alpha, list] of buckets) {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      for (const p of list) ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    ctx.globalAlpha = 1;
  };
  frame = requestAnimationFrame(tick);

  return {
    show(index: number) {
      if (index === current && phase !== 'scatter') return;
      if (reduceMotion) {
        begin(index);
        particles.forEach((p) => { p.x = p.tx; p.y = p.ty; p.vx = 0; p.vy = 0; });
        return;
      }
      queued = index;
      if (phase !== 'scatter') { phase = 'scatter'; phaseStart = performance.now(); scatter(); }
    },
    dispose() {
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      resizeObserver.disconnect();
      visibility.disconnect();
      themeObserver.disconnect();
      scheme.removeEventListener('change', recolor);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    },
  };
}
