import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { heroFeatured, menu } from '../data/menu'
import { useCart } from '../store/cart'

export default function SignatureTrio() {
  const { add } = useCart()

  return (
    <section className="bg-[var(--cream)] py-[clamp(80px,12vw,140px)] px-[clamp(20px,5vw,80px)]">
      <div className="text-center mb-[clamp(48px,8vw,80px)]">
        <div className="flex justify-center items-center gap-3 mb-4">
          <span className="filigree" />
          <span className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--forest)]">OUR SIGNATURES</span>
          <span className="filigree" />
        </div>
        <h2 className="font-[var(--font-display)] font-light text-[clamp(36px,6vw,72px)] text-[var(--ink)] leading-[1.05]">
          Three plates. <em className="text-[var(--brass)] not-italic italic">One royal table.</em>
        </h2>
        <p className="max-w-[560px] mx-auto mt-5 font-[var(--font-body)] text-[13px] leading-[1.9] text-[var(--muted)] normal-case">
          The crown of our menu — the three biryanis we'd serve to a king. The full menu lives one tap away.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[clamp(16px,3vw,32px)] max-w-[1200px] mx-auto">
        {heroFeatured.map((featured, i) => {
          const dish = menu.find(d => d.id === featured.id)!
          return (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="card overflow-hidden"
            >
              <img src={dish.image} alt={dish.name} className="aspect-[4/5] object-cover w-full" loading="lazy" />
              <div className="p-[clamp(20px,3vw,32px)]">
                <div className={`${dish.isVeg ? 'veg-dot' : 'nonveg-dot'} mb-4`} />
                <div className="font-[var(--font-caps)] text-[9px] tracking-[0.32em] text-[var(--brass)] mb-2.5">
                  {featured.tagline}
                </div>
                <h3 className="font-[var(--font-display)] text-[28px] font-normal text-[var(--ink)] mb-3 leading-[1.1]">
                  {dish.name}
                </h3>
                <p className="font-[var(--font-body)] text-[12px] leading-[1.9] text-[var(--muted)] normal-case mb-4.5">
                  {dish.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-[var(--faint)]">
                  <span className="font-[var(--font-display)] text-[22px] text-[var(--forest)]">
                    ₹{dish.price}
                  </span>
                  <button onClick={() => add(dish)} className="cta-pill !px-[18px] !py-[8px]">
                    ADD
                  </button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="text-center mt-[clamp(40px,6vw,64px)]">
        <Link to="/menu" className="font-[var(--font-caps)] text-[11px] tracking-[0.28em] text-[var(--forest)] hover:text-[var(--brass)] transition-colors">
          EXPLORE THE FULL MENU →
        </Link>
      </div>
    </section>
  )
}
