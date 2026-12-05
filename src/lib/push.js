/** Web Push: subscribe this device to order-status notifications.
 *  The subscription is stored server-side only; the browser never sees other orders. */
import { db } from '@/lib/firebase.js'
import { sha256Hex } from '@/lib/codes.js'

const VAPID = import.meta.env.VITE_VAPID_PUBLIC_KEY

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(base64)
  const out = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i)
  return out
}

export const pushSupported = () =>
  typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window

export async function enablePush(code) {
  if (!pushSupported()) return { ok: false, reason: 'unsupported' }
  if (!VAPID) return { ok: false, reason: 'not_configured' }

  const permission = await Notification.requestPermission()
  if (permission !== 'granted') return { ok: false, reason: permission }

  const reg = await navigator.serviceWorker.ready
  let sub = await reg.pushManager.getSubscription()
  if (!sub) {
    sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(VAPID) })
  }

  if (db) {
    const id = await sha256Hex(sub.endpoint)
    const { doc, setDoc, serverTimestamp } = await import('firebase/firestore')
    await setDoc(doc(db, 'push', id), {
      endpoint: sub.endpoint,
      keys: sub.toJSON().keys,
      code: String(code || '').toUpperCase(),
      createdAt: serverTimestamp(),
      expireAt: Date.now() + 1000 * 60 * 60 * 24 * 30,
    })
  }
  return { ok: true }
}

export async function notifyNow(title, body) {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
  try {
    const reg = await navigator.serviceWorker?.ready
    if (reg?.showNotification) {
      await reg.showNotification(title, { body, icon: '/images/icon-192.png', badge: '/images/icon-192.png', dir: 'rtl', lang: 'ar', tag: 'checkin-order' })
    } else {
      new Notification(title, { body, icon: '/images/icon-192.png' })
    }
  } catch { /* blocked */ }
}
