import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const TrayContext = createContext(null)

/** TrayContext — the interactive "order tray" state. */
export function TrayProvider({ children }) {
  const [lines, setLines] = useState(() => new Map())
  const [open, setOpen] = useState(false)
  // a timestamp the header and the cart bar watch so they can react to a real add
  const [lastAdd, setLastAdd] = useState(0)

  const add = useCallback((item, opts = {}) => {
    setLines((m) => {
      const next = new Map(m)
      next.set(item.id, { item, qty: (next.get(item.id)?.qty || 0) + 1 })
      return next
    })
    setLastAdd(Date.now())
    if (opts.open !== false) setOpen(true)
  }, [])

  /** addMany — a dish sheet adds one line with its quantity in a single step. */
  const addMany = useCallback((entries, opts = {}) => {
    if (!entries.length) return
    setLines((m) => {
      const next = new Map(m)
      for (const { item, qty } of entries) {
        if (!item || !qty) continue
        next.set(item.id, { item, qty: (next.get(item.id)?.qty || 0) + qty })
      }
      return next
    })
    setLastAdd(Date.now())
    if (opts.open !== false) setOpen(true)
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
    () => ({ lines, list, count, total, open, setOpen, add, addMany, dec, remove, clear, lastAdd }),
    [lines, list, count, total, open, add, addMany, dec, remove, clear, lastAdd],
  )
  return <TrayContext.Provider value={value}>{children}</TrayContext.Provider>
}

export function useTray() {
  const ctx = useContext(TrayContext)
  if (!ctx) throw new Error('useTray outside TrayProvider')
  return ctx
}
