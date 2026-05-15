import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { MenuItem } from '../data/menu'

export type CartLine = { item: MenuItem; qty: number }

type CartState = {
  lines: CartLine[]
  add: (item: MenuItem) => void
  remove: (id: string) => void
  inc: (id: string) => void
  dec: (id: string) => void
  clear: () => void
  total: () => number
  count: () => number
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (item) => set((s) => {
        const existing = s.lines.find(l => l.item.id === item.id)
        if (existing) return { lines: s.lines.map(l => l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l) }
        return { lines: [...s.lines, { item, qty: 1 }] }
      }),
      remove: (id) => set((s) => ({ lines: s.lines.filter(l => l.item.id !== id) })),
      inc:    (id) => set((s) => ({ lines: s.lines.map(l => l.item.id === id ? { ...l, qty: l.qty + 1 } : l) })),
      dec:    (id) => set((s) => ({ lines: s.lines.map(l => l.item.id === id ? { ...l, qty: Math.max(0, l.qty - 1) } : l).filter(l => l.qty > 0) })),
      clear:  ()   => set({ lines: [] }),
      total:  ()   => get().lines.reduce((t, l) => t + l.item.price * l.qty, 0),
      count:  ()   => get().lines.reduce((c, l) => c + l.qty, 0),
    }),
    { name: 'bheemasena-cart' }
  )
)
