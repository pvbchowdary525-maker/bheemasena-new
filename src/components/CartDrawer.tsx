import { motion, AnimatePresence } from 'motion/react'
import { X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../store/cart'

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { lines, total, inc, dec, remove, clear } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    // Generate WhatsApp text
    let text = "Hello, I'd like to place an order:%0A"
    lines.forEach(l => { text += `- ${l.qty}x ${l.item.name} (₹${l.item.price * l.qty})%0A` })
    text += `%0ATotal: ₹${total()}`
    window.open(`https://wa.me/919999999999?text=${text}`, '_blank')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 bg-[rgba(6,31,23,0.55)] z-[90]" onClick={onClose} />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="fixed top-0 right-0 bottom-0 w-[min(420px,100vw)] bg-[var(--ivory)] z-[100] flex flex-col"
          >
            <div className="p-[20px_24px] border-b border-[var(--faint)] flex justify-between items-center">
              <span className="font-[var(--font-caps)] text-[12px] tracking-[0.28em] text-[var(--ink)]">YOUR FEAST</span>
              <button onClick={onClose} className="w-9 h-9 bg-transparent flex items-center justify-center">
                <X size={16} stroke="var(--ink)" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-[16px_24px]">
              {lines.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-70">
                  <img src="/logo/bhima-mace.svg" alt="Bhima Mace" className="w-12 h-12 mb-4 opacity-50" />
                  <p className="font-[var(--font-display)] italic text-[20px] text-[var(--ink)] mb-4">Your plate is empty.</p>
                  <button onClick={() => { onClose(); navigate('/menu'); }} className="font-[var(--font-caps)] text-[11px] tracking-[0.28em] text-[var(--forest)] underline">
                    BROWSE THE MENU →
                  </button>
                </div>
              ) : (
                <div className="flex flex-col">
                  {lines.map((line) => (
                    <div key={line.item.id} className="flex gap-[14px] py-4 border-b border-[var(--faint)] relative">
                      <img src={line.item.image} alt={line.item.name} className="w-16 h-16 rounded-[4px] object-cover" />
                      <div className="flex-1 flex flex-col">
                        <div className="font-[var(--font-display)] text-[17px] text-[var(--ink)] pr-6">{line.item.name}</div>
                        <div className="font-[var(--font-body)] text-[12px] text-[var(--muted)] mb-2">₹{line.item.price}</div>
                        <div className="flex items-center mt-auto w-fit border border-[var(--brass)] rounded-[4px] bg-[var(--ivory)] h-[24px]">
                          <button onClick={() => dec(line.item.id)} className="w-6 h-full flex items-center justify-center text-[var(--ink)] font-bold">-</button>
                          <span className="w-6 h-full flex items-center justify-center text-[12px] font-bold text-[var(--ink)] border-x border-[var(--brass)] bg-[var(--brass)] bg-opacity-20">{line.qty}</span>
                          <button onClick={() => inc(line.item.id)} className="w-6 h-full flex items-center justify-center text-[var(--ink)] font-bold">+</button>
                        </div>
                      </div>
                      <button onClick={() => remove(line.item.id)} className="absolute top-4 right-0 text-[var(--muted)] hover:text-[var(--ink)] p-1">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {lines.length > 0 && (
              <div className="p-[20px_24px] border-t border-[var(--faint)] bg-[var(--cream-warm)]">
                <div className="flex justify-between items-end mb-2">
                  <span className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[var(--muted)]">SUBTOTAL</span>
                  <span className="font-[var(--font-display)] text-[24px] text-[var(--forest)] leading-none">₹{total()}</span>
                </div>
                <div className="font-[var(--font-body)] text-[11px] text-[var(--muted)] normal-case mb-5">
                  Taxes & delivery calculated at checkout.
                </div>
                <div className="flex flex-col gap-3">
                  <button onClick={handleCheckout} className="cta-pill w-full">CHECKOUT VIA WHATSAPP</button>
                  <button className="cta-ghost w-full !border-[var(--forest)] !text-[var(--forest)] hover:!bg-[var(--forest)] hover:!text-[var(--cream)]">ORDER VIA SWIGGY</button>
                  <button onClick={clear} className="font-[var(--font-caps)] text-[9px] text-[var(--muted)] tracking-[0.2em] text-center mt-2 hover:text-[var(--ink)]">CLEAR CART</button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
