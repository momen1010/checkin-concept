/**
 * Menu data hook — Firestore `menu` collection when Firebase is configured,
 * bundled data as the offline fallback so the demo always renders.
 */
import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase.js'
import { items as fallbackItems } from '@/data/menu.js'

export function useMenu() {
  const [items, setItems] = useState(fallbackItems)
  const [source, setSource] = useState('bundled')

  useEffect(() => {
    if (!db) return
    let alive = true
    import('firebase/firestore').then(({ collection, getDocs, orderBy, query }) =>
      getDocs(query(collection(db, 'menu'), orderBy('sort', 'asc'))),
    )
      .then((snap) => {
        if (!alive || snap.empty) return
        setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
        setSource('firestore')
      })
      .catch(() => {})
    return () => { alive = false }
  }, [])

  return { items, source }
}
