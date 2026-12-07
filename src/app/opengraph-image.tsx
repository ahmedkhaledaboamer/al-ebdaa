import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

import { site } from '@/lib/site'

export const alt = 'Al Ebdaa Al Motamayez — Documents Clearing in Dubai'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Shared social card. Latin text only: the default OG font has no Arabic glyphs. */
export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/images/logo.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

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
          background: 'linear-gradient(135deg, #173459 0%, #0b1f3a 55%, #071427 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div
            style={{
              display: 'flex',
              width: 96,
              height: 96,
              borderRadius: 20,
              background: 'white',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={104} height={104} alt="" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 40, fontWeight: 700 }}>{site.name.en}</div>
            <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.65)' }}>Documents Clearing · Dubai</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 960 }}>
            Company Setup, Visas & Golden Visa —
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, color: '#c9a24b' }}>Done for you.</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30 }}>
          <div style={{ display: 'flex', padding: '12px 28px', borderRadius: 999, background: '#25d366', color: '#071427', fontWeight: 700 }}>
            WhatsApp {site.phoneDisplay}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.6)' }}>{site.url.replace(/^https?:\/\//, '')}</div>
        </div>
      </div>
    ),
    size
  )
}
