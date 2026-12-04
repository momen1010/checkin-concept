/** Offers hook — Firestore `offers` collection with bundled fallback. */
import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase.js'
import { offers as fallback } from '@/data/menu.js'

export function useOffers() {
  const [offers, setOffers] = useState(fallback)

  useEffect(() => {
    if (!db) return
    let alive = true
    import('firebase/firestore').then(({ collection, getDocs, orderBy, query }) =>
      getDocs(query(collection(db, 'offers'), orderBy('sort', 'asc'))),
    )
      .then((snap) => {
        if (!alive || snap.empty) return
        const all = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
        setOffers({
          crunch: all.filter((o) => o.family === 'crunch'),
          saytara: all.filter((o) => o.family === 'saytara'),
        })
      })
      .catch(() => {})
    return () => { alive = false }
  }, [])

  return { offers }
}
