import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

export default function CtaBanner() {
  return (
    <section id="cta" className="relative min-h-[60vh] overflow-hidden flex items-center">
      {/* TODO: REPLACE → /public/images/cta-banner.jpg */}
      <img
        src="/images/cta-banner.jpg"
        alt="Restaurant Interior"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(6,31,23,0.88)] to-[rgba(6,31,23,0.55)]" />
      
      <div className="relative z-10 px-[clamp(20px,5vw,80px)] py-[clamp(64px,10vw,120px)] max-w-[900px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)] mb-5"
        >
          RESERVE OR ORDER
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="font-[var(--font-display)] font-light text-[clamp(36px,6vw,72px)] text-[var(--cream)] leading-[1.0] mb-7"
        >
          The table is set.<br />
          <em className="text-[var(--brass-glow)] not-italic italic">Now eat like a king.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="font-[var(--font-body)] text-[13px] leading-[1.9] text-[rgba(245,237,220,0.75)] normal-case max-w-[480px] mb-9"
        >
          Reserve your seat or have the feast delivered home. Both work. Both are royal.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          className="flex flex-wrap gap-3.5"
        >
          <Link to="/menu" className="cta-pill">ORDER NOW</Link>
          <Link to="/contact#reserve" className="cta-ghost">RESERVE A TABLE</Link>
        </motion.div>
      </div>
    </section>
  )
}
