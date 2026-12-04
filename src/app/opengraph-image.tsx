import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Nextron Electrical & Instrumentation: skilled technicians, fast response';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), 'src/logo/nextron-logo.png'), 'base64');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#0a1f47',
          color: '#edf2f9',
        }}
      >
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={`data:image/png;base64,${logo}`} width={312} height={180} />
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 84, lineHeight: 1.05, letterSpacing: -3 }}>
          <span>Skilled technicians.</span>
          <span style={{ color: '#ffa21f' }}>Fast response.</span>
        </div>
      </div>
    ),
    size,
  );
}
