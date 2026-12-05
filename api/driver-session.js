/** POST /api/driver-session  { token }
 *  Exchanges a short-lived driver link token for a Firebase session limited to
 *  one order (custom claims: driver, orderId). No customer data in the link. */
import { db, auth, sha256, json, rateLimited } from './_lib.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'method' })
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'anon'
  if (rateLimited('drv:' + ip, 30)) return json(res, 429, { error: 'too_many' })

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  const token = String(body.token || '').trim()
  if (!/^[a-f0-9]{32,64}$/i.test(token)) return json(res, 400, { error: 'bad_token' })

  try {
    const ref = db().doc(`dispatch/${sha256(token)}`)
    const snap = await ref.get()
    if (!snap.exists) return json(res, 404, { error: 'link_invalid' })
    const d = snap.data() || {}
    if (d.revoked) return json(res, 410, { error: 'link_revoked' })
    if (!d.expiresAt || Number(d.expiresAt) < Date.now()) return json(res, 410, { error: 'link_expired' })

    const orderId = String(d.orderId)
    const customToken = await auth().createCustomToken(`driver_${orderId}`, {
      driver: true,
      orderId,
      dispatch: sha256(token).slice(0, 12),
    })
    return json(res, 200, { token: customToken, orderId, expiresAt: Number(d.expiresAt) })
  } catch {
    return json(res, 500, { error: 'server' })
  }
}
