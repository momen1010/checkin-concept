/**
 * OffersProvider — loads the offers collection once for the whole site and
 * exposes the live ones (active + inside their date window).
 */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { db } from '@/lib/firebase.js'
import { offers as bundledOffers } from '@/data/menu.js'
import { isLive, sortOffers } from '@/lib/offers.js'

const OffersContext = createContext(null)

const fallback = [...bundledOffers.crunch, ...bundledOffers.saytara].map((o) => ({
  ...o,
  type: 'bundle',
  active: true,
  badge: o.badge || 'عرض',
}))

export function OffersProvider({ children }) {
  const [all, setAll] = useState(fallback)

  useEffect(() => {
    if (!db) return undefined
    let alive = true
    import('firebase/firestore')
      .then(({ collection, getDocs }) => getDocs(collection(db, 'offers')))
      .then((snap) => {
        if (!alive || snap.empty) return
        setAll(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
      })
      .catch(() => {})
    return () => { alive = false }
  }, [])

  const value = useMemo(
    () => ({ all, offers: sortOffers(all.filter((o) => isLive(o))) }),
    [all],
  )

  return <OffersContext.Provider value={value}>{children}</OffersContext.Provider>
}

export function useOffers() {
  return useContext(OffersContext) || { all: fallback, offers: sortOffers(fallback) }
}
