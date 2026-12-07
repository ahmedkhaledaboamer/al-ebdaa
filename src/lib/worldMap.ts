import 'server-only'

import DottedMap from 'dotted-map'

import { cities, hub, type City } from './locations'

export type MapPoint = City & { x: number; y: number }

export type ReachMap = {
  width: number
  height: number
  /** All land dots as one compact path (each dot is a zero-length, round-capped segment). */
  dotsPath: string
  hub: MapPoint
  cities: (MapPoint & { arc: string })[]
}

let cached: ReachMap | null = null

/** Built once per server process (and at build time for static pages). */
export function getReachMap(): ReachMap {
  if (cached) return cached

  const map = new DottedMap({
    height: 64,
    grid: 'diagonal',
    region: { lat: { min: 8, max: 60 }, lng: { min: -12, max: 92 } },
  })

  const place = (c: City): MapPoint => {
    const { x, y } = map.addPin({ lat: c.lat, lng: c.lng })
    return { ...c, x, y }
  }

  const h = place(hub)
  const placed = cities.map(place)

  const points = map.getPoints()
  const width = Math.ceil(Math.max(...points.map((p) => p.x))) + 1
  const height = Math.ceil(Math.max(...points.map((p) => p.y))) + 1
  const r = (n: number) => Math.round(n * 100) / 100
  const dotsPath = points.map((p) => `M${r(p.x)} ${r(p.y)}h0`).join('')

  return (cached = {
    width,
    height,
    dotsPath,
    hub: h,
    cities: placed.map((c) => ({ ...c, arc: arcPath(c, h) })),
  })
}

/** Quadratic curve from a city into the hub, bowed upwards. */
function arcPath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.hypot(dx, dy)
  let nx = -dy / len
  let ny = dx / len
  if (ny > 0) {
    nx = -nx
    ny = -ny
  }
  const bow = Math.max(1.6, len * 0.22)
  const cx = (from.x + to.x) / 2 + nx * bow
  const cy = (from.y + to.y) / 2 + ny * bow
  const f = (n: number) => n.toFixed(2)
  return `M${f(from.x)} ${f(from.y)}Q${f(cx)} ${f(cy)} ${f(to.x)} ${f(to.y)}`
}
