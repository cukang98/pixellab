import { ImageResponse } from '@vercel/og';

export const runtime = 'edge';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') || 'A darkroom for the browser.';
  const subtitle =
    searchParams.get('subtitle') || 'Compress · Convert · Crop · Adjust · Mark · Cut out · Batch';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '64px 72px',
          background: '#FAF7F2',
          color: '#0E0E0C',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                border: '2px solid #0E0E0C',
                background: '#FAF7F2',
                display: 'flex',
                flexWrap: 'wrap',
                padding: 6,
                gap: 4,
              }}
            >
              <div style={{ width: 14, height: 14, background: '#CCFF33', border: '1.5px solid #0E0E0C' }} />
              <div style={{ width: 14, height: 14, border: '1.5px solid #0E0E0C' }} />
              <div style={{ width: 14, height: 14, border: '1.5px solid #0E0E0C' }} />
              <div style={{ width: 14, height: 14, background: '#FF5E3A', border: '1.5px solid #0E0E0C' }} />
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5 }}>pixel/lab</div>
          </div>
          <div
            style={{
              border: '1.5px solid #0E0E0C',
              padding: '6px 12px',
              fontSize: 14,
              fontFamily: 'monospace',
              textTransform: 'uppercase',
              letterSpacing: 2,
            }}
          >
            № 001 · Vol. 01
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              fontSize: 110,
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: -4,
              maxWidth: 1000,
              display: 'flex',
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 24, color: '#5C5A52', maxWidth: 900, fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 1.5 }}>
            {subtitle}
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 8 }}>
            <div style={{ background: '#CCFF33', border: '1.5px solid #0E0E0C', padding: '6px 12px', fontSize: 14, fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 2 }}>
              No upload
            </div>
            <div style={{ border: '1.5px solid #0E0E0C', padding: '6px 12px', fontSize: 14, fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 2 }}>
              On-device
            </div>
            <div style={{ border: '1.5px solid #0E0E0C', padding: '6px 12px', fontSize: 14, fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 2 }}>
              MIT
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
