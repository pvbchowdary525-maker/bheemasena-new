import { motion } from 'motion/react'

export default function StoryBlock() {
  return (
    <section id="story" className="bg-[var(--cream-warm)] py-[clamp(80px,12vw,140px)] px-[clamp(20px,5vw,80px)] text-center">
      <div className="max-w-[720px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-3 mb-6"
        >
          <span className="filigree" />
          <span className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--forest)]">THE LEGEND</span>
          <span className="filigree" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className="font-[var(--font-display)] font-light text-[clamp(36px,6vw,72px)] leading-[0.95] text-[var(--ink)] mb-7 mt-6"
        >
          Named for the strongest <em className="text-[var(--forest)] not-italic italic">appetite in the epic.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.24 }}
          className="font-[var(--font-body)] text-[13px] leading-[1.9] text-[var(--muted)] normal-case mb-4.5"
        >
          Bhima — second of the Pandavas — was said to eat for ten. His feasts were the stuff of legend: whole goats roasted, mountains of rice, rivers of ghee. He didn't eat to live. He lived to eat.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.36 }}
          className="font-[var(--font-body)] text-[13px] leading-[1.9] text-[var(--muted)] normal-case"
        >
          We named our restaurant for him because we believe food should fill more than the stomach. Every biryani we plate is built for that hunger — generous, royal, and unapologetic.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.48 }}
          className="w-[28px] h-px bg-[var(--brass)] mx-auto mt-8"
        />
      </div>
    </section>
  )
}
