/**
 * Menu insights — what customers actually order together, computed from real
 * orders by the admin board and stored in `insights/menu` for the public site.
 * Nothing is invented: with no orders there are no suggestions.
 */
import { db } from '@/lib/firebase.js'

export const INSIGHTS_ID = 'menu'

export function computeInsights(orders = []) {
  const pairs = new Map()
  const single = new Map()
  for (const o of orders) {
    if (o.status === 'cancelled') continue
    const ids = [...new Set((o.lines || []).map((l) => l.id).filter(Boolean))]
    for (const id of ids) single.set(id, (single.get(id) || 0) + 1)
    for (let i = 0; i < ids.length; i += 1) {
      for (let j = i + 1; j < ids.length; j += 1) {
        const k = [ids[i], ids[j]].sort().join('|')
        pairs.set(k, (pairs.get(k) || 0) + 1)
      }
    }
  }
  const out = {}
  for (const [k, n] of pairs) {
    const [a, b] = k.split('|')
    ;(out[a] = out[a] || []).push({ id: b, n })
    ;(out[b] = out[b] || []).push({ id: a, n })
  }
  for (const k of Object.keys(out)) out[k].sort((x, y) => y.n - x.n)
  const top = [...single].sort((a, b) => b[1] - a[1]).map(([id, n]) => ({ id, n }))
  return { pairs: out, top, orders: orders.filter((o) => o.status !== 'cancelled').length }
}

export async function saveInsights(data) {
  if (!db) return false
  const { doc, setDoc, serverTimestamp } = await import('firebase/firestore')
  await setDoc(doc(db, 'insights', INSIGHTS_ID), { ...data, updatedAt: serverTimestamp() })
  return true
}

export async function loadInsights() {
  if (!db) return null
  const { doc, getDoc } = await import('firebase/firestore')
  const snap = await getDoc(doc(db, 'insights', INSIGHTS_ID))
  return snap.exists() ? snap.data() : null
}
