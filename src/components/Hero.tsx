import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { heroFeatured, menu } from '../data/menu'
import { useCart } from '../store/cart'

export default function Hero() {
  const [selectedHero, setSelectedHero] = useState(0)
  const { add } = useCart()

  const featuredDish = menu.find(d => d.id === heroFeatured[selectedHero].id)!

  // The hero uses an array of images directly or finds them from the menu data.
  // The spec requested three explicit hero shots. We'll use the ones from menu, but ensure they match the hero shots.
  const heroImages = [
    '/images/hero-kundan.jpg',
    '/images/hero-joint.jpg',
    '/images/hero-kaju.jpg',
  ]

  const currentHeroImage = heroImages[selectedHero]

  const handleNext = () => setSelectedHero((s) => (s + 1) % heroFeatured.length)
  const handlePrev = () => setSelectedHero((s) => (s === 0 ? heroFeatured.length - 1 : s - 1))

  return (
    <section className="relative min-h-screen bg-[var(--cream)] pt-[clamp(120px,16vh,160px)] px-[clamp(20px,5vw,80px)] pb-[60px] flex flex-col md:grid md:grid-cols-[1fr_1.2fr_1fr] md:items-center md:gap-10 overflow-hidden before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_100%_0%,rgba(184,137,58,0.1)_0%,transparent_50%),radial-gradient(circle_at_0%_100%,rgba(6,31,23,0.05)_0%,transparent_50%)] before:pointer-events-none">
      
      {/* Mobile: stacked, Tablet/Desktop: left column */}
      <div className="relative z-10 flex flex-col h-full md:justify-center">
        <div className="flex items-center gap-3 mb-5 md:mb-8 w-fit mx-auto md:mx-0">
          <span className="filigree" />
          <span className="font-[var(--font-caps)] text-[9px] tracking-[0.28em] text-[var(--emerald)]">
            ROYAL FEAST · EST. BHEEMASENA
          </span>
          <span className="filigree" />
        </div>

        <h1 className="font-[var(--font-display)] flex flex-col text-center md:text-left leading-[0.95]">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0 }}
            className="font-light text-[clamp(48px,14vw,96px)] text-[var(--ink)]"
          >
            hotel
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="font-normal italic text-[clamp(48px,14vw,96px)] text-[var(--forest)]"
          >
            bheemasena
          </motion.span>
        </h1>

        <p className="font-[var(--font-body)] italic text-[18px] text-[var(--muted)] mt-4 leading-[1.4] text-center md:text-left max-w-[320px] mx-auto md:mx-0">
          A feast fit for a king. Built for the family.
        </p>

        {/* Scroll Hint (Mobile pushes to bottom, Desktop stays in left col) */}
        <div className="hidden md:flex items-center gap-2.5 mt-16 ml-2">
          <div className="w-px h-7 bg-[var(--muted)] overflow-hidden relative">
            <div className="w-[3px] h-[3px] bg-[var(--brass)] rounded-full absolute top-0 -left-[1px] scroll-dot" />
          </div>
          <span className="font-[var(--font-caps)] text-[9px] tracking-[0.3em] text-[var(--faint)]">
            SCROLL
          </span>
        </div>
      </div>

      {/* Center column (Plate + info) */}
      <div className="relative z-10 flex flex-col items-center mt-8 md:mt-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={selectedHero}
            // TODO: REPLACE → hero images
            src={currentHeroImage}
            alt={featuredDish.name}
            initial={{ opacity: 0, scale: 0.92, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.92, rotate: 6 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="w-full max-w-[480px] mx-auto object-contain drop-shadow-[0_30px_50px_rgba(6,31,23,0.25)]"
          />
        </AnimatePresence>

        <div className="text-center mt-6">
          <div className="font-[var(--font-caps)] text-[10px] tracking-[0.3em] text-[var(--brass)]">
            {heroFeatured[selectedHero].tagline}
          </div>
          <div className="font-[var(--font-display)] italic text-[32px] text-[var(--forest)] mt-2">
            {featuredDish.name}
          </div>
          <button onClick={() => add(featuredDish)} className="cta-pill mt-5">
            ₹{featuredDish.price} — ADD TO CART
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-4 mt-8 md:hidden">
          {heroFeatured.map((_, i) => (
            <button
              key={i}
              onClick={() => setSelectedHero(i)}
              className={`w-2.5 h-2.5 rounded-full border border-[var(--faint)] transition-all ${
                selectedHero === i ? 'bg-[var(--brass)] scale-120 border-[var(--brass)]' : ''
              }`}
              aria-label={`Select dish ${i + 1}`}
            />
          ))}
        </div>

        {/* Prev/Next */}
        <div className="flex items-center justify-center gap-5 mt-6 md:hidden">
          <button onClick={handlePrev} className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[var(--muted)]">
            &lt; PREV
          </button>
          <button onClick={handleNext} className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[var(--muted)]">
            NEXT &gt;
          </button>
        </div>
      </div>

      {/* Right Column (Desktop cards) */}
      <div className="hidden md:flex flex-col gap-4 relative z-10 justify-center items-end">
        {heroFeatured.map((featured, i) => {
          const dish = menu.find(d => d.id === featured.id)!
          const isActive = selectedHero === i
          return (
            <motion.button
              key={dish.id}
              onClick={() => setSelectedHero(i)}
              whileInView={{ x: [40, 0], opacity: [0, 1] }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`flex items-center gap-4 p-3 pr-6 w-[280px] text-left transition-all ${isActive ? 'card-active' : 'card'}`}
            >
              {/* TODO: REPLACE → dish.image */}
              <img src={dish.image} alt={dish.name} className="w-14 h-14 rounded-full object-cover shadow-md" loading="lazy" />
              <div className="flex-1">
                <div className={`font-[var(--font-caps)] text-[12px] tracking-[0.05em] mb-0.5 ${isActive ? 'text-[var(--forest-deep)]' : 'text-[var(--ink)]'}`}>
                  {dish.name}
                </div>
                <div className={`font-[var(--font-body)] text-[10px] uppercase-none ${isActive ? 'text-[var(--forest-deep)] opacity-80' : 'text-[var(--muted)]'}`}>
                  {featured.tagline}
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Mobile Scroll Hint */}
      <div className="flex items-center justify-center gap-2.5 mt-12 md:hidden relative z-10">
        <div className="w-px h-7 bg-[var(--muted)] overflow-hidden relative">
          <div className="w-[3px] h-[3px] bg-[var(--brass)] rounded-full absolute top-0 -left-[1px] scroll-dot" />
        </div>
        <span className="font-[var(--font-caps)] text-[9px] tracking-[0.3em] text-[var(--faint)]">
          SCROLL
        </span>
      </div>

    </section>
  )
}
