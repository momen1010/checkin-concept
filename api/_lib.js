/** Shared server helpers: Firebase Admin (service account from env), auth check, JSON. */
import crypto from 'node:crypto'
import { initializeApp, getApps, cert } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { getAuth } from 'firebase-admin/auth'

export const ADMINS = ['momen@checkin-momen.app', 'memo70931@gmail.com']

export function adminApp() {
  const apps = getApps()
  if (apps.length) return apps[0]
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_B64
  if (!raw) throw new Error('server not configured')
  const sa = JSON.parse(Buffer.from(raw, 'base64').toString('utf8'))
  return initializeApp({ credential: cert(sa), projectId: sa.project_id })
}

export const db = () => getFirestore(adminApp())
export const auth = () => getAuth(adminApp())

export const sha256 = (s) => crypto.createHash('sha256').update(String(s)).digest('hex')
export const last10 = (s) => String(s || '').replace(/\D/g, '').slice(-10)

export function json(res, code, body) {
  res.statusCode = code
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

/** Admin check: verified Firebase ID token whose email is whitelisted, or an admin claim. */
export async function requireAdmin(req) {
  const header = req.headers.authorization || ''
  const idToken = header.startsWith('Bearer ') ? header.slice(7) : ''
  if (!idToken) return null
  try {
    const decoded = await auth().verifyIdToken(idToken)
    const ok = (decoded.email && ADMINS.includes(decoded.email)) || decoded.admin === true
    return ok ? decoded : null
  } catch {
    return null
  }
}

// simple per-instance rate limit for the public tracking lookup
const hits = new Map()
export function rateLimited(key, max = 20, windowMs = 60_000) {
  const now = Date.now()
  const rec = hits.get(key)
  if (!rec || now - rec.start > windowMs) {
    hits.set(key, { start: now, n: 1 })
    return false
  }
  rec.n += 1
  return rec.n > max
}

export const STATUS_NAMES = {
  new: 'تم الاستلام',
  preparing: 'قيد التحضير',
  'on-way': 'في الطريق',
  done: 'تم التسليم',
  cancelled: 'ملغي',
}
