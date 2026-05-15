import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="bg-[var(--cream)] min-h-screen pt-[clamp(110px,14vh,140px)] px-[clamp(20px,5vw,80px)] pb-[clamp(80px,12vw,140px)] w-full overflow-hidden">
      
      {/* 1. Hero */}
      <section className="text-center mb-[clamp(64px,10vw,120px)] max-w-[800px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex justify-center items-center gap-3 mb-6">
          <span className="filigree" />
          <span className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--forest)]">OUR STORY</span>
          <span className="filigree" />
        </motion.div>
        
        <motion.h1 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-[var(--font-display)] font-light text-[clamp(44px,9vw,96px)] leading-[0.95] text-[var(--ink)] mb-6">
          Where Bhima's <em className="text-[var(--forest)] not-italic italic">hunger</em> meets your home.
        </motion.h1>
        
        <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="font-[var(--font-display)] italic text-[18px] text-[var(--muted)] max-w-[600px] mx-auto leading-[1.5]">
          We named our kitchen for the strongest eater in the Mahabharata — and built it to feed your family the same way.
        </motion.p>
      </section>

      {/* 2. The Legend */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(32px,6vw,64px)] mb-[clamp(64px,10vw,120px)] items-center max-w-[1200px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="order-1 md:order-1">
          {/* TODO: REPLACE → /public/images/about-bhima.jpg */}
          <img src="/images/about-bhima.jpg" alt="Bhima Legend" className="w-full aspect-[4/5] object-cover rounded-[4px] shadow-lg" loading="lazy" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="order-2 md:order-2 py-[clamp(0px,4vw,48px)]">
          <div className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)] mb-4">BHEEMA · THE WARRIOR</div>
          <h2 className="font-[var(--font-display)] italic text-[clamp(28px,5vw,48px)] text-[var(--forest)] mb-6 leading-[1.1]">The appetite of a thousand.</h2>
          <p className="font-[var(--font-body)] text-[13px] leading-[1.9] text-[var(--muted)] normal-case mb-4">
            In the Mahabharata, Bhima was the second Pandava — born of the wind god Vayu, blessed with the strength of ten thousand elephants. His hunger was as legendary as his strength. When he ate, he ate completely.
          </p>
          <p className="font-[var(--font-body)] text-[13px] leading-[1.9] text-[var(--muted)] normal-case">
            We start with that idea: a meal should be honest, generous, and made with strength. Nothing thin. Nothing apologetic.
          </p>
        </motion.div>
      </section>

      {/* 3. The Kitchen */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(32px,6vw,64px)] mb-[clamp(64px,10vw,120px)] items-center max-w-[1200px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="order-2 md:order-1 py-[clamp(0px,4vw,48px)]">
          <div className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)] mb-4">THE KITCHEN</div>
          <h2 className="font-[var(--font-display)] italic text-[clamp(28px,5vw,48px)] text-[var(--forest)] mb-6 leading-[1.1]">Slow fire. Steady hands.</h2>
          <p className="font-[var(--font-body)] text-[13px] leading-[1.9] text-[var(--muted)] normal-case mb-4">
            A proper dum biryani cannot be rushed. It requires precise hand-marination, aged basmati, and the slow, steady heat of a sealed pot. Our kitchen operates on these old rules.
          </p>
          <p className="font-[var(--font-body)] text-[13px] leading-[1.9] text-[var(--muted)] normal-case">
            We source our spices whole and grind them fresh. The result is a deeper, more resonant flavor that you can taste in every grain.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="order-1 md:order-2">
          {/* TODO: REPLACE → /public/images/about-kitchen.jpg */}
          <img src="/images/about-kitchen.jpg" alt="Our Kitchen" className="w-full aspect-[4/5] object-cover rounded-[4px] shadow-lg" loading="lazy" />
        </motion.div>
      </section>

      {/* 4. The Family */}
      <section className="text-center max-w-[720px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)] mb-4">
          THE FAMILY
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-[var(--font-display)] italic text-[clamp(32px,5vw,56px)] text-[var(--forest)] mb-6 leading-[1.1]">
          Three generations. One pot.
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="font-[var(--font-body)] text-[13px] leading-[1.9] text-[var(--muted)] normal-case">
          Hotel Bheemasena is a family business. The recipes we use are the ones we grew up with, passed down and refined over three generations. Our roots are deeply embedded in regional culinary traditions, and we bring that heritage to your table every single day.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          {/* TODO: REPLACE → /public/images/about-team.jpg */}
          <img src="/images/about-team.jpg" alt="Our Family" className="w-full aspect-video object-cover rounded-[4px] shadow-lg mt-8" loading="lazy" />
        </motion.div>
      </section>

      {/* 5. CTA strip */}
      <section className="text-center mt-[clamp(64px,10vw,120px)]">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-[var(--font-display)] italic text-[40px] text-[var(--forest)] mb-6">
          Come hungry.
        </motion.h2>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="flex gap-[14px] justify-center flex-wrap">
          <Link to="/menu" className="cta-pill">BROWSE MENU</Link>
          <Link to="/contact#reserve" className="cta-ghost !border-[var(--forest)] !text-[var(--forest)] hover:!bg-[var(--forest)] hover:!text-[var(--cream)]">RESERVE TABLE</Link>
        </motion.div>
      </section>

    </div>
  )
}
