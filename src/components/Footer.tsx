import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[var(--forest-deep)] text-[var(--cream)] px-[clamp(20px,5vw,80px)] pt-[clamp(56px,8vw,100px)] pb-7">
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_1fr] gap-16 mb-14 max-w-[1440px] mx-auto">
        
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-[0_4px_18px_rgba(184,137,58,0.4),inset_0_-4px_8px_rgba(6,31,23,0.3)] bg-[radial-gradient(circle_at_30%_30%,var(--brass-glow),var(--brass)_60%,var(--forest)_100%)]">
              <img src="/logo/bhima-mace.svg" alt="Bhima Mace" className="w-7 h-7" style={{ filter: 'brightness(0) invert(1) sepia(1) saturate(3) hue-rotate(320deg)' }} />
            </div>
            <span className="font-[var(--font-caps)] text-[16px] tracking-[0.22em] text-[var(--cream)]">
              BHEEMASENA
            </span>
          </div>
          <div className="font-[var(--font-caps)] text-[9px] tracking-[0.28em] text-[rgba(245,237,220,0.5)] mt-3.5">
            A FEAST FIT FOR A KING.
          </div>
          <p className="font-[var(--font-body)] text-[11px] leading-[1.8] text-[rgba(245,237,220,0.6)] mt-5 max-w-[240px] uppercase-none">
            {/* // TODO: REPLACE → full address */}
            123 Royal Heritage Street, Jubilee Hills, Hyderabad - 500033
          </p>
        </div>

        <div className="flex flex-col gap-4.5">
          <h4 className="font-[var(--font-caps)] text-[9px] tracking-[0.32em] text-[var(--brass)] mb-1">EXPLORE</h4>
          {[
            { path: '/', label: 'HOME' },
            { path: '/menu', label: 'MENU' },
            { path: '/about', label: 'ABOUT' },
            { path: '/contact', label: 'CONTACT' },
            { path: '/contact#reserve', label: 'RESERVE TABLE' }
          ].map(link => (
            <Link key={link.label} to={link.path} className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[rgba(245,237,220,0.55)] hover:text-[var(--cream)] transition-colors w-fit">
              {link.label}
            </Link>
          ))}
        </div>

        <div>
          <div className="flex flex-col gap-4.5 mb-7">
            <h4 className="font-[var(--font-caps)] text-[9px] tracking-[0.32em] text-[var(--brass)] mb-1">ORDER</h4>
            <a href="#" className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[rgba(245,237,220,0.55)] hover:text-[var(--cream)] transition-colors w-fit">SWIGGY</a>
            <a href="#" className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[rgba(245,237,220,0.55)] hover:text-[var(--cream)] transition-colors w-fit">ZOMATO</a>
            <a href="#" className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[rgba(245,237,220,0.55)] hover:text-[var(--cream)] transition-colors w-fit">WHATSAPP ORDER</a>
          </div>
          <div className="flex flex-col gap-4.5">
            <h4 className="font-[var(--font-caps)] text-[9px] tracking-[0.32em] text-[var(--brass)] mb-1">FOLLOW</h4>
            <a href="#" className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[rgba(245,237,220,0.55)] hover:text-[var(--cream)] transition-colors w-fit">INSTAGRAM</a>
            <a href="#" className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[rgba(245,237,220,0.55)] hover:text-[var(--cream)] transition-colors w-fit">FACEBOOK</a>
            <a href="#" className="font-[var(--font-caps)] text-[10px] tracking-[0.22em] text-[rgba(245,237,220,0.55)] hover:text-[var(--cream)] transition-colors w-fit">YOUTUBE</a>
          </div>
        </div>

      </div>

      <div className="pt-6 border-t border-[rgba(245,237,220,0.1)] flex justify-between items-center flex-wrap gap-3.5 max-w-[1440px] mx-auto">
        <span className="font-[var(--font-caps)] text-[8px] tracking-[0.25em] text-[rgba(245,237,220,0.3)]">
          © 2026 HOTEL BHEEMASENA. ALL RIGHTS RESERVED.
        </span>
        <span className="font-[var(--font-caps)] text-[8px] tracking-[0.25em] text-[var(--brass)]">
          EAT LIKE A KING.
        </span>
      </div>
    </footer>
  )
}
