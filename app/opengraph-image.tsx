import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Share preview used by every page (WhatsApp, LinkedIn, X, Slack...).
export const alt = 'Cinqode — Five crafts. One team. Shipped.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const logo = await readFile(join(process.cwd(), 'public/brand/cinqode-wordmark-dark.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: '72px 80px', background: '#070b16', color: '#eef2ff',
          backgroundImage: 'radial-gradient(circle at 78% 30%, rgba(74,120,255,0.35), transparent 55%)',
        }}
      >
        <img alt="" height={64} src={logoSrc} width={341} />
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>
          <span>Five crafts.</span>
          <span>One team.</span>
          <span style={{ color: '#4a78ff' }}>Shipped.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#8d99ba' }}>
          AI · Web &amp; Mobile · Cloud &amp; Server · Design &amp; Edit · Support
        </div>
      </div>
    ),
    size,
  );
}
