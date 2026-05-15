import { useState } from 'react'
import { motion } from 'motion/react'
import { menu, menuCategories } from '../data/menu'
import type { MenuItem } from '../data/menu'
import { useCart } from '../store/cart'

export default function Menu() {
  const [filterMode, setFilterMode] = useState<'all' | 'veg' | 'nonveg'>('all')
  const { add, lines, inc, dec, count, total } = useCart()

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 160 // offset for sticky header
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const filteredCategories = menuCategories.map(cat => {
    let items = menu.filter(m => m.category === cat.id)
    if (filterMode === 'veg') items = items.filter(m => m.isVeg === true)
    if (filterMode === 'nonveg') items = items.filter(m => m.isVeg === false)
    return { ...cat, items }
  }).filter(cat => cat.items.length > 0)

  return (
    <div className="bg-[var(--cream)] min-h-screen pb-32">
      {/* Page Header */}
      <div className="pt-[clamp(110px,14vh,140px)] px-[clamp(20px,5vw,64px)] pb-[32px] text-center">
        <div className="flex justify-center items-center gap-3 mb-4">
          <span className="filigree" />
          <span className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--forest)]">THE FULL MENU</span>
          <span className="filigree" />
        </div>
        <h1 className="font-[var(--font-display)] font-light text-[clamp(40px,8vw,80px)] text-[var(--ink)] leading-[1.0]">
          Choose your <em className="text-[var(--forest)] not-italic italic">feast.</em>
        </h1>
        <p className="font-[var(--font-body)] text-[14px] text-[var(--muted)] mt-4">
          Tap to add. Build your royal plate.
        </p>
      </div>

      {/* Sticky Filter Bar */}
      <div className="sticky top-[80px] z-20 bg-[var(--cream)] border-b border-[var(--faint)] px-[clamp(16px,4vw,48px)] py-3">
        {/* Row 1: Veg/Non-Veg Toggle */}
        <div className="flex gap-2 mb-3">
          {[
            { id: 'all', label: 'ALL' },
            { id: 'veg', label: 'VEG' },
            { id: 'nonveg', label: 'NON-VEG' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterMode(f.id as any)}
              className={`px-[18px] py-[8px] rounded-full font-[var(--font-caps)] text-[10px] tracking-[0.22em] border border-[var(--faint)] transition-colors ${
                filterMode === f.id ? 'bg-[var(--forest)] text-[var(--cream)]' : 'bg-[var(--cream)] text-[var(--ink)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Row 2: Category Chips */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {filteredCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleScrollTo(cat.id)}
              className="px-[14px] py-[8px] rounded-full font-[var(--font-caps)] text-[10px] tracking-[0.22em] border border-[var(--faint)] bg-[var(--cream)] text-[var(--ink)] whitespace-nowrap"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-[1200px] mx-auto">
        {filteredCategories.map(cat => (
          <section key={cat.id} id={cat.id} className="pt-[clamp(32px,5vw,56px)] px-[clamp(20px,5vw,64px)] pb-[clamp(24px,4vw,40px)]">
            {/* Category Header */}
            <div className="flex justify-center items-center gap-3 mb-6 border-b border-[var(--faint)] pb-[24px]">
              <span className="filigree" />
              <h2 className="font-[var(--font-caps)] text-[11px] tracking-[0.32em] text-[var(--forest)]">{cat.label}</h2>
              <span className="filigree" />
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cat.items.map((item: MenuItem) => {
                const cartLine = lines.find(l => l.item.id === item.id)
                const inCart = !!cartLine
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="card grid grid-cols-[1fr_96px] sm:grid-cols-[1fr_120px] gap-4 p-[clamp(14px,3vw,20px)]"
                  >
                    {/* LEFT */}
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2 mb-1">
                        <div className={item.isVeg ? 'veg-dot' : 'nonveg-dot'} />
                        <span className="font-[var(--font-caps)] text-[9px] text-[var(--brass)] tracking-[0.2em]">BIRYANI</span>
                      </div>
                      <h3 className="font-[var(--font-display)] font-medium text-[clamp(18px,3vw,22px)] text-[var(--ink)] mt-1 leading-[1.1]">
                        {item.name}
                      </h3>
                      {item.servingNote && (
                        <div className="font-[var(--font-body)] italic text-[11px] text-[var(--brass-deep)] mt-0.5">
                          {item.servingNote}
                        </div>
                      )}
                      <p className="font-[var(--font-body)] text-[12px] leading-[1.7] text-[var(--muted)] normal-case mt-2 max-w-[38ch]">
                        {item.description}
                      </p>
                      <div className="font-[var(--font-display)] text-[20px] text-[var(--forest)] mt-3">
                        ₹{item.price}
                      </div>
                    </div>

                    {/* RIGHT */}
                    <div className="flex flex-col relative h-full">
                      <img src={item.image} alt={item.name} className="w-full aspect-square object-cover rounded-[4px]" loading="lazy" />
                      <div className="absolute -bottom-3 right-0 left-0 flex justify-center">
                        {!inCart ? (
                          <button onClick={() => add(item)} className="cta-pill !px-[14px] !py-[6px] !text-[10px] shadow-md w-fit whitespace-nowrap">
                            ADD
                          </button>
                        ) : (
                          <div className="flex items-center bg-[var(--brass)] rounded-full h-[28px] shadow-md overflow-hidden">
                            <button onClick={() => dec(item.id)} className="w-[28px] h-full flex items-center justify-center font-bold text-[var(--forest-deep)] bg-[var(--brass-glow)] hover:bg-[var(--brass)]">-</button>
                            <span className="w-[24px] text-center text-[11px] font-bold text-[var(--forest-deep)]">{cartLine.qty}</span>
                            <button onClick={() => inc(item.id)} className="w-[28px] h-full flex items-center justify-center font-bold text-[var(--forest-deep)] bg-[var(--brass-glow)] hover:bg-[var(--brass)]">+</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Floating Cart Pill */}
      {count() > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0, x: '-50%' }}
          animate={{ y: 0, opacity: 1, x: '-50%' }}
          className="fixed bottom-5 left-1/2 z-30 w-[min(560px,calc(100vw-32px))] bg-[var(--forest-deep)] text-[var(--cream)] rounded-full p-[14px_22px] shadow-[0_12px_40px_rgba(6,31,23,0.35)] flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span className="font-[var(--font-caps)] text-[11px] tracking-[0.22em] pt-0.5">
              {count()} ITEMS · ₹{total()}
            </span>
          </div>
          <button onClick={() => document.querySelector('.cart-button')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))} className="cta-pill !bg-[var(--brass)] !text-[var(--forest-deep)] !py-[8px]">
            VIEW CART →
          </button>
        </motion.div>
      )}
    </div>
  )
}
