import { getReachMap } from '@/lib/worldMap'

// Built once at build time. The land dots (~70 KB of path data) used to be inlined twice
// in every page with the map (HTML + React payload); as a separate file they are cached.
export const dynamic = 'force-static'

export function GET() {
  const { width, height, dotsPath } = getReachMap()
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">` +
    `<path d="${dotsPath}" stroke="#fff" stroke-opacity="0.16" stroke-width="0.42" stroke-linecap="round"/></svg>`
  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=2592000, stale-while-revalidate=86400',
    },
  })
}
