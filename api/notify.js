/** POST /api/notify { code, status } (admin only) → Web Push to that order's devices.
 *
 *  Firestore is reached with the admin's own ID token, so this route needs no
 *  service account. The only secrets it needs are the VAPID pair.
 */
import * as webpush from 'web-push'
import { json, requireAdmin, STATUS_NAMES } from './_lib.js'

// The demo's own Firebase project. Public by design - it is in the browser bundle too.
const PROJECT = process.env.FIREBASE_PROJECT_ID || 'gen-lang-client-0907198274'
const DOCS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`

const bearer = (idToken) => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${idToken}` })

/** Every push subscription registered for this tracking code. */
async function pushSubsFor(code, idToken) {
  const res = await fetch(`${DOCS}:runQuery`, {
    method: 'POST',
    headers: bearer(idToken),
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'push' }],
        where: {
          fieldFilter: { field: { fieldPath: 'code' }, op: 'EQUAL', value: { stringValue: code } },
        },
        limit: 50,
      },
    }),
  })
  if (!res.ok) throw new Error('query_failed')
  const rows = await res.json()
  return rows
    .filter((r) => r && r.document)
    .map((r) => {
      const f = r.document.fields || {}
      return {
        id: String(r.document.name || '').split('/').pop(),
        endpoint: f.endpoint?.stringValue || '',
        keys: {
          p256dh: f.keys?.mapValue?.fields?.p256dh?.stringValue || '',
          auth: f.keys?.mapValue?.fields?.auth?.stringValue || '',
        },
      }
    })
}

async function dropPushSub(id, idToken) {
  await fetch(`${DOCS}/push/${id}`, { method: 'DELETE', headers: bearer(idToken) }).catch(() => {})
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'method' })
  const who = await requireAdmin(req)
  if (!who) return json(res, 401, { error: 'unauthorized' })
  const idToken = String(req.headers.authorization || '').slice(7)

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  const code = String(body.code || '').trim().toUpperCase()
  const status = String(body.status || '').trim()
  if (!code || !STATUS_NAMES[status]) return json(res, 400, { error: 'bad_input' })

  try {
    webpush.setVapidDetails(
      process.env.VAPID_SUBJECT || 'mailto:noreply@example.com',
      process.env.VAPID_PUBLIC_KEY,
      process.env.VAPID_PRIVATE_KEY,
    )
  } catch {
    return json(res, 500, { error: 'vapid_not_configured' })
  }

  const payload = JSON.stringify({
    title: 'تشك-إن',
    body: `طلبك بقى: ${STATUS_NAMES[status]}`,
    url: '/track',
    tag: `checkin-${code}`,
  })

  try {
    const subs = await pushSubsFor(code, idToken)
    let sent = 0
    let failed = 0
    let pruned = 0
    for (const s of subs) {
      if (!s.endpoint || !s.keys.p256dh || !s.keys.auth) continue
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: s.keys }, payload, { TTL: 3600 })
        sent += 1
      } catch (e) {
        failed += 1
        if (e?.statusCode === 404 || e?.statusCode === 410) {
          await dropPushSub(s.id, idToken)
          pruned += 1
        }
      }
    }
    return json(res, 200, { ok: true, subs: subs.length, sent, failed, pruned })
  } catch {
    return json(res, 500, { error: 'server' })
  }
}
