import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const pin = (tone, pulse) =>
  L.divIcon({
    className: '',
    html: `<span style="position:relative;display:block;width:16px;height:16px;border-radius:999px;background:${tone};border:3px solid #fff;box-shadow:0 1px 6px rgba(0,0,0,.45)">${
      pulse
        ? '<span style="position:absolute;inset:-10px;border-radius:999px;background:' + tone + '33;animation:none"></span>'
        : ''
    }</span>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  })

/** LiveMap — a small OpenStreetMap panel (Leaflet, no API key). */
export default function LiveMap({ center, zoom = 15, markers = [], height = 220, className = '' }) {
  const box = useRef(null)
  const map = useRef(null)
  const layer = useRef(null)

  useEffect(() => {
    if (!box.current || map.current) return undefined
    const m = L.map(box.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap',
    }).addTo(m)
    m.setView([center?.lat || 28.1099, center?.lng || 30.7503], zoom)
    layer.current = L.layerGroup().addTo(m)
    map.current = m
    return () => { m.remove(); map.current = null; layer.current = null }
  }, [])

  const key = JSON.stringify(markers)

  useEffect(() => {
    const m = map.current
    const group = layer.current
    if (!m || !group) return
    group.clearLayers()
    const pts = []
    for (const mk of markers) {
      if (!Number.isFinite(Number(mk.lat)) || !Number.isFinite(Number(mk.lng))) continue
      const point = [Number(mk.lat), Number(mk.lng)]
      pts.push(point)
      L.marker(point, { icon: pin(mk.tone || '#B61115', mk.pulse) }).addTo(group).bindPopup(mk.label || '')
    }
    if (pts.length === 1) m.setView(pts[0], zoom)
    else if (pts.length > 1) m.fitBounds(pts, { padding: [28, 28], maxZoom: zoom })
  }, [key, zoom])

  return <div ref={box} className={`z-0 overflow-hidden rounded-lg border border-line ${className}`} style={{ height }} />
}
