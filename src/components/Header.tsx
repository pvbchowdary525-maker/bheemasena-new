import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronDown, ShoppingCart } from 'lucide-react'
import { useCart } from '../store/cart'

export default function Header({ onCartClick }: { onCartClick: () => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count } = useCart()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <>
      <div className={`navbar-pill ${scrolled ? 'scrolled' : ''}`}>
        <button onClick={() => setOpen(!open)} className="flex items-center gap-2.5 pl-3 pr-4 h-full">
          <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-[0_4px_18px_rgba(184,137,58,0.4),inset_0_-4px_8px_rgba(6,31,23,0.3)] bg-[radial-gradient(circle_at_30%_30%,var(--brass-glow),var(--brass)_60%,var(--forest)_100%)]">
            <img src="/logo/bhima-mace.svg" alt="Bhima Mace" className="w-6 h-6" style={{ filter: 'brightness(0) invert(1) sepia(1) saturate(3) hue-rotate(320deg)' }} />
          </div>
          <span className="font-[var(--font-caps)] text-[13px] tracking-[0.22em] text-[var(--forest-deep)]">
            BHEEMASENA
          </span>
          <ChevronDown size={14} className={`transition-transform text-[var(--forest-deep)] ${open ? 'rotate-180' : ''}`} />
        </button>

        <div className="w-px h-6 bg-[rgba(10,24,20,0.1)]" />

        <button onClick={onCartClick} className="w-[42px] h-[42px] flex items-center justify-center relative">
          <ShoppingCart size={18} strokeWidth={1.6} className="text-[var(--forest-deep)]" />
          {count() > 0 && (
            <span className="absolute top-1 right-0 bg-[var(--brass)] text-[var(--forest-deep)] text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center">
              {count()}
            </span>
          )}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: -8, x: '-50%' }}
              className="fixed top-[78px] left-1/2 z-50 w-[min(360px,calc(100vw-32px))] bg-[var(--ivory)] border border-[rgba(10,24,20,0.08)] rounded-[14px] p-6 shadow-[0_24px_80px_rgba(6,31,23,0.18)] flex flex-col"
            >
              <nav className="flex flex-col gap-1">
                {[
                  { path: '/', label: 'HOME' },
                  { path: '/menu', label: 'MENU' },
                  { path: '/about', label: 'ABOUT' },
                  { path: '/contact', label: 'CONTACT' },
                ].map((item) => {
                  const isActive = location.pathname === item.path
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 p-3.5 font-[var(--font-caps)] text-[12px] tracking-[0.22em] rounded-md transition-colors ${
                        isActive ? 'text-[var(--brass)]' : 'text-[var(--ink)] hover:bg-[var(--cream-warm)]'
                      }`}
                    >
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[var(--brass)] shrink-0" />}
                      <span className={isActive ? '' : 'ml-3'}>{item.label}</span>
                    </Link>
                  )
                })}
              </nav>

              <div className="w-full h-px bg-[var(--faint)] my-4" />

              <div className="flex gap-3">
                <Link to="/contact#reserve" className="flex-1 text-center py-3 border border-[var(--brass)] text-[var(--brass)] rounded-full font-[var(--font-caps)] text-[10px] tracking-[0.22em] uppercase font-semibold">
                  RESERVE TABLE
                </Link>
                <Link to="/menu" className="flex-1 text-center py-3 bg-[var(--brass)] text-[var(--forest-deep)] rounded-full font-[var(--font-caps)] text-[10px] tracking-[0.22em] uppercase font-semibold">
                  ORDER NOW
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
