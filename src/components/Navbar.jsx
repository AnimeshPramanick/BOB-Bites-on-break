import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, Menu, Pause, Play, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { SITE_CONFIG } from '../config/siteConfig'

const NAV_LINKS = [
  { label: 'Cravings', href: '#cravings' },
  { label: 'Chicken', href: '#showcase-chicken' },
  { label: 'Pizza', href: '#showcase-pizza' },
  { label: 'Burgers', href: '#showcase-burger' },
  { label: 'Drinks', href: '#showcase-drinks' },
  { label: 'Menu', href: '#menu' },
]

export function Navbar({ motionPaused, onToggleMotion }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed top-1.5 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#F5F1E9] border-b-2 border-[#171717] py-2 shadow-[0_4px_0_rgba(23,23,23,0.12)]'
          : 'bg-transparent py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Brand Logo */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="group flex items-center gap-2.5 shrink-0"
          data-cursor="HOME"
          aria-label="BOB Bites On Break — Back to top"
        >
          <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center transition-transform group-hover:-rotate-6">
            <BrandMark className="h-full w-full" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl sm:text-2xl tracking-wide text-[#B7191D]">
              {SITE_CONFIG.brandMark}
              <span className="font-playful text-[#171717] ml-1 text-base sm:text-lg font-bold">Bites On Break</span>
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#171717]/70">
              Street Food Cart
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative font-body text-sm font-extrabold uppercase tracking-wider text-[#171717] transition-colors hover:text-[#B7191D] py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleMotion}
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center border-2 border-[#171717] bg-white text-[#171717] hover:bg-[#F5C51B] transition-colors"
            title={motionPaused ? 'Resume ambient animations' : 'Pause ambient animations'}
            aria-label={motionPaused ? 'Resume ambient animations' : 'Pause ambient animations'}
          >
            {motionPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>

          <a
            href="#location"
            onClick={(e) => handleLinkClick(e, '#location')}
            data-cursor="FIND"
            className="btn-poster hidden sm:inline-flex items-center gap-2 border-2 border-[#171717] bg-[#B7191D] px-4 py-2 font-display text-sm tracking-wider uppercase text-white shadow-poster-sm hover:bg-[#171717] hover:text-[#F5C51B]"
          >
            <MapPin className="h-4 w-4" />
            Find Cart
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center border-2 border-[#171717] bg-[#F5C51B] text-[#171717] shadow-poster-sm active:translate-y-0.5"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {open ? <X className="h-6 w-6" strokeWidth={2.5} /> : <Menu className="h-6 w-6" strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-[68px] bg-[#171717]/60 lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -18, clipPath: 'inset(0 0 100% 0)' }}
              animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
              exit={{ opacity: 0, y: -14, clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-4 right-4 top-[74px] border-3 border-[#171717] bg-[#F5F1E9] shadow-[8px_8px_0_#B7191D] p-5 lg:hidden z-50"
            >
              <div className="flex flex-col divide-y-2 divide-[#171717]/15">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx }}
                    className="flex items-center justify-between py-3 font-display text-2xl uppercase tracking-wide text-[#171717] active:text-[#B7191D]"
                  >
                    <span>{link.label}</span>
                    <span className="font-playful text-base font-bold text-[#B7191D]">0{idx + 1}</span>
                  </motion.a>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                <a
                  href="#location"
                  onClick={(e) => handleLinkClick(e, '#location')}
                  className="btn-poster flex-1 inline-flex items-center justify-center gap-2 border-2 border-[#171717] bg-[#B7191D] py-3 font-display text-base uppercase tracking-wider text-white shadow-poster-sm"
                >
                  <MapPin className="h-4 w-4" />
                  Find Our Cart
                </a>
                <button
                  type="button"
                  onClick={onToggleMotion}
                  className="inline-flex h-[50px] w-[50px] items-center justify-center border-2 border-[#171717] bg-[#F5C51B] text-[#171717] shadow-poster-sm"
                  aria-label={motionPaused ? 'Resume animations' : 'Pause animations'}
                >
                  {motionPaused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
