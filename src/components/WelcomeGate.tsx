import { motion, AnimatePresence } from 'motion/react'

export default function WelcomeGate({ isOpen }: { isOpen: boolean }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] bg-[var(--forest-deep)] flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.0, ease: [0.19, 1, 0.22, 1] }}
          >
            <img src="/logo/bhima-mace.svg" alt="Bhima Mace" className="w-16 h-16" style={{ filter: 'brightness(0) saturate(100%) invert(80%) sepia(21%) saturate(996%) hue-rotate(349deg) brightness(89%) contrast(85%)' }} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="font-[var(--font-caps)] text-[11px] tracking-[0.4em] text-[var(--brass)] mt-6">
              HOTEL BHEEMASENA
            </div>
            <div className="font-[var(--font-display)] italic text-[18px] text-[rgba(245,237,220,0.7)] mt-3">
              A feast fit for a king.
            </div>
            <div className="flex gap-1.5 mt-4">
              <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} className="w-1 h-1 rounded-full bg-[var(--brass)]" />
              <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} className="w-1 h-1 rounded-full bg-[var(--brass)]" />
              <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }} className="w-1 h-1 rounded-full bg-[var(--brass)]" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
