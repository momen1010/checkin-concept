/** POST /api/track { code, phone } → order status, only if the phone hash matches. */
import { fsGet, sha256, last10, json, rateLimited } from './_lib.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'method' })
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'anon'
  if (rateLimited(ip)) return json(res, 429, { error: 'too_many' })

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  const code = String(body.code || '').trim().toUpperCase()
  const phone = last10(body.phone)
  if (!/^[A-Z0-9]{4,12}$/.test(code) || phone.length !== 10) return json(res, 400, { error: 'bad_input' })

  try {
    const data = await fsGet(`track/${code}`)
    if (!data) return json(res, 404, { found: false })
    if (!data.phoneHash || data.phoneHash !== sha256(phone)) return json(res, 404, { found: false })

    const d = await fsGet(`deliveries/${data.orderId || code}`)
    const fresh = d && d.at && Date.now() - Number(d.at) < 3 * 60_000
    return json(res, 200, {
      found: true,
      status: data.status || 'new',
      updatedAt: data.updatedAt ? Date.parse(data.updatedAt) : null,
      now: Date.now(),
      driver: d && fresh ? { lat: d.lat, lng: d.lng, at: d.at, stage: d.stage } : null,
      driverLastSeen: d && d.at ? Number(d.at) : null,
    })
  } catch {
    return json(res, 500, { error: 'server' })
  }
}
