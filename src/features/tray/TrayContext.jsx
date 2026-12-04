import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const TrayContext = createContext(null)

/** TrayContext — the interactive "order tray" demo state. */
export function TrayProvider({ children }) {
  const [lines, setLines] = useState(() => new Map())
  const [open, setOpen] = useState(false)

  const add = useCallback((item) => {
    setLines((m) => {
      const next = new Map(m)
      next.set(item.id, { item, qty: (next.get(item.id)?.qty || 0) + 1 })
      return next
    })
    setOpen(true)
  }, [])

  const dec = useCallback((id) => {
    setLines((m) => {
      const next = new Map(m)
      const l = next.get(id)
      if (!l) return m
      if (l.qty <= 1) next.delete(id)
      else next.set(id, { ...l, qty: l.qty - 1 })
      return next
    })
  }, [])

  const remove = useCallback((id) => {
    setLines((m) => { const n = new Map(m); n.delete(id); return n })
  }, [])

  const clear = useCallback(() => setLines(new Map()), [])

  const { count, total, list } = useMemo(() => {
    let c = 0; let t = 0; const l = []
    for (const { item, qty } of lines.values()) {
      c += qty; t += qty * item.price; l.push({ item, qty })
    }
    return { count: c, total: t, list: l }
  }, [lines])

  const value = useMemo(
    () => ({ lines, list, count, total, open, setOpen, add, dec, remove, clear }),
    [lines, list, count, total, open, add, dec, remove, clear],
  )
  return <TrayContext.Provider value={value}>{children}</TrayContext.Provider>
}

export function useTray() {
  const ctx = useContext(TrayContext)
  if (!ctx) throw new Error('useTray outside TrayProvider')
  return ctx
}
