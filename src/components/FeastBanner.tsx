import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

export default function FeastBanner() {
  return (
    <section className="relative min-h-[70vh] md:min-h-screen overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <motion.img
        // TODO: REPLACE → /public/images/feast-poster.jpg
        src="/images/feast-poster.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1.12 }}
        transition={{ duration: 18, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
      />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(6,31,23,0.5)] to-[rgba(6,31,23,0.85)]" />

      {/* Centered content */}
      <div className="relative z-10 px-[clamp(20px,5vw,64px)] py-[clamp(40px,8vw,80px)] text-center max-w-[720px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)]"
        >
          THE FEAST
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="font-[var(--font-display)] italic font-light text-[clamp(56px,12vw,144px)] text-[var(--cream)] leading-[0.95] mt-5 mb-7 drop-shadow-[0_6px_40px_rgba(0,0,0,0.5)]"
        >
          BUILT FOR A KING.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="font-[var(--font-body)] text-[14px] leading-[1.9] text-[rgba(245,237,220,0.8)] normal-case max-w-[520px] mx-auto"
        >
          From the warrior's appetite of Bhima to a plate set for your family — every grain, every spice, every minute under fire is portioned for royal satisfaction.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          className="flex gap-[14px] mt-10 flex-wrap justify-center"
        >
          <Link to="/menu" className="cta-pill">ORDER NOW</Link>
          <Link to="/contact#reserve" className="cta-ghost">RESERVE TABLE</Link>
        </motion.div>
      </div>
    </section>
  )
}
