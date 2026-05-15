import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { useLocation } from 'react-router-dom'

export default function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [guests, setGuests] = useState('2')
  const [notes, setNotes] = useState('')
  const location = useLocation()

  useEffect(() => {
    if (location.hash === '#reserve') {
      const el = document.getElementById('reserve')
      if (el) {
        setTimeout(() => {
          window.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' })
        }, 100)
      }
    }
  }, [location])

  const handleReserve = () => {
    const text = `Hello, I'd like to reserve a table.%0A%0AName: ${name}%0APhone: ${phone}%0ADate: ${date}%0ATime: ${time}%0AGuests: ${guests}%0A${notes ? `Notes: ${notes}` : ''}`
    window.open(`https://wa.me/919999999999?text=${text}`, '_blank')
  }

  return (
    <div className="bg-[var(--cream)] min-h-screen pt-[clamp(110px,14vh,140px)] px-[clamp(20px,5vw,80px)] pb-[clamp(80px,12vw,140px)] w-full overflow-hidden">
      
      {/* 1. Hero header */}
      <section className="text-center mb-[clamp(48px,8vw,96px)]">
        <div className="flex justify-center items-center gap-3 mb-4">
          <span className="filigree" />
          <span className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--forest)]">GET IN TOUCH</span>
          <span className="filigree" />
        </div>
        <h1 className="font-[var(--font-display)] font-light text-[clamp(40px,8vw,80px)] leading-[1.05] text-[var(--ink)]">
          Reserve a table. <em className="text-[var(--forest)] not-italic italic">Or just say hello.</em>
        </h1>
      </section>

      {/* 2. Contact info row */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 max-w-[1000px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card p-6 text-center">
          <div className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)] mb-3">VISIT</div>
          <div className="font-[var(--font-display)] italic text-[18px] text-[var(--ink)] mb-2">Hotel Bheemasena</div>
          <div className="font-[var(--font-body)] text-[12px] leading-[1.7] text-[var(--muted)] max-w-[200px] mx-auto uppercase-none">
            {/* // TODO: REPLACE */}
            123 Royal Heritage Street, Jubilee Hills, Hyderabad - 500033
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="card p-6 text-center">
          <div className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)] mb-3">CALL</div>
          <a href="tel:+919999999999" className="font-[var(--font-display)] italic text-[22px] text-[var(--ink)] hover:text-[var(--forest)] transition-colors">
            {/* // TODO: REPLACE */}
            +91 99999 99999
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="card p-6 text-center">
          <div className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)] mb-3">HOURS</div>
          <div className="font-[var(--font-body)] text-[12px] leading-[1.7] text-[var(--ink)] uppercase-none">
            Mon–Sun · 11:00 AM – 11:00 PM
          </div>
        </motion.div>
      </section>

      {/* 3. Reservation form */}
      <section id="reserve" className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1200px] mx-auto items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="order-1 lg:order-1 w-full">
          {/* TODO: REPLACE → /public/images/contact-interior.jpg */}
          <img src="/images/contact-interior.jpg" alt="Restaurant Interior" className="w-full aspect-[4/5] object-cover rounded-[4px] shadow-lg" loading="lazy" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="order-2 lg:order-2 p-[clamp(20px,4vw,48px)]">
          <div className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)] mb-3">RESERVE A TABLE</div>
          <h2 className="font-[var(--font-display)] italic text-[clamp(28px,5vw,44px)] text-[var(--ink)] mb-6 leading-[1.1]">Book your seat at the feast.</h2>
          
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="res-name" className="sr-only">Name</label>
              <input id="res-name" type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="font-[var(--font-body)] text-[14px] p-[12px_14px] border border-[var(--faint)] rounded-[4px] bg-[var(--ivory)] focus:border-[var(--brass)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brass)] transition-colors" />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label htmlFor="res-phone" className="sr-only">Phone</label>
              <input id="res-phone" type="tel" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="font-[var(--font-body)] text-[14px] p-[12px_14px] border border-[var(--faint)] rounded-[4px] bg-[var(--ivory)] focus:border-[var(--brass)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brass)] transition-colors" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-date" className="sr-only">Date</label>
                <input id="res-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="font-[var(--font-body)] text-[14px] p-[12px_14px] border border-[var(--faint)] rounded-[4px] bg-[var(--ivory)] focus:border-[var(--brass)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brass)] transition-colors text-[var(--ink)]" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-time" className="sr-only">Time</label>
                <input id="res-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="font-[var(--font-body)] text-[14px] p-[12px_14px] border border-[var(--faint)] rounded-[4px] bg-[var(--ivory)] focus:border-[var(--brass)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brass)] transition-colors text-[var(--ink)]" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="res-guests" className="sr-only">Guests</label>
              <select id="res-guests" value={guests} onChange={(e) => setGuests(e.target.value)} className="font-[var(--font-body)] text-[14px] p-[12px_14px] border border-[var(--faint)] rounded-[4px] bg-[var(--ivory)] focus:border-[var(--brass)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brass)] transition-colors text-[var(--ink)]">
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
                <option value="7">7 Guests</option>
                <option value="8">8 Guests</option>
                <option value="9">9 Guests</option>
                <option value="10">10 Guests</option>
                <option value="11">11 Guests</option>
                <option value="12+">12+ Guests</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="res-notes" className="sr-only">Notes</label>
              <textarea id="res-notes" rows={3} placeholder="Any special requests?" value={notes} onChange={(e) => setNotes(e.target.value)} className="font-[var(--font-body)] text-[14px] p-[12px_14px] border border-[var(--faint)] rounded-[4px] bg-[var(--ivory)] focus:border-[var(--brass)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brass)] transition-colors resize-none" />
            </div>

            <button onClick={handleReserve} className="cta-pill w-full mt-2 !py-3.5">
              SEND VIA WHATSAPP
            </button>
            <div className="font-[var(--font-caps)] text-[9px] text-center text-[var(--muted)] mt-2">
              Or call us directly: +91 99999 99999
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. Order links banner */}
      <section className="bg-[var(--forest-deep)] text-[var(--cream)] p-[clamp(48px,8vw,96px)_clamp(20px,5vw,64px)] text-center mt-20 rounded-[4px] max-w-[1200px] mx-auto">
        <div className="flex justify-center items-center gap-3 mb-4">
          <span className="filigree" />
          <span className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--brass)]">DELIVERY</span>
          <span className="filigree" />
        </div>
        <h2 className="font-[var(--font-display)] italic text-[clamp(28px,5vw,48px)] mb-8 leading-[1.1]">
          Or have the feast sent home.
        </h2>
        <div className="flex justify-center flex-wrap gap-4">
          <a href="#" className="cta-pill !bg-[var(--cream)] !text-[var(--forest-deep)] hover:!bg-[var(--brass-glow)]">ORDER ON SWIGGY</a>
          <a href="#" className="cta-pill !bg-[var(--cream)] !text-[var(--forest-deep)] hover:!bg-[var(--brass-glow)]">ORDER ON ZOMATO</a>
        </div>
      </section>

      {/* 5. Map placeholder */}
      <section className="mt-16 max-w-[1200px] mx-auto">
        <div className="w-full aspect-video bg-[var(--cream-warm)] rounded-[4px] flex flex-col items-center justify-center gap-3">
          <div className="font-[var(--font-caps)] text-[10px] tracking-[0.32em] text-[var(--forest)]">MAP</div>
          <div className="font-[var(--font-display)] italic text-[18px] text-[var(--muted)]">Embed Google Maps iframe here</div>
          {/* // TODO: REPLACE → <iframe src="google-maps-embed-url" .../> */}
        </div>
      </section>

    </div>
  )
}
