/**
 * Firebase bootstrap — reads config from VITE_FB_* env vars.
 * Exports null db/auth when not configured: the site then runs fully on bundled data.
 */
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const cfg = {
  apiKey: import.meta.env.VITE_FB_API_KEY,
  authDomain: import.meta.env.VITE_FB_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FB_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FB_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FB_SENDER_ID,
  appId: import.meta.env.VITE_FB_APP_ID,
}

export const firebaseConfig = cfg

export const isFirebaseConfigured = Boolean(cfg.apiKey && cfg.projectId && cfg.appId)

export const app = isFirebaseConfigured ? initializeApp(cfg) : null
export const db = app ? getFirestore(app) : null
export const auth = app ? getAuth(app) : null
