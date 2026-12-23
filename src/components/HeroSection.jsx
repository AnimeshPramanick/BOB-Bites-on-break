import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, Flame, MapPin, Sparkles } from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import { BasilLeafAccent, ChilliAccent, TomatoSliceAccent } from './BrandMark'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection({ motionPaused }) {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Entrance choreography
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.from('.hero-badge', { y: -24, opacity: 0, duration: 0.45 })
          .from('.hero-line', { y: 58, opacity: 0, skewY: 3, duration: 0.6, stagger: 0.08 }, '-=0.2')
          .from('.hero-copy', { y: 20, opacity: 0, duration: 0.45 }, '-=0.25')
          .from('.hero-cta', { y: 18, opacity: 0, stagger: 0.08, duration: 0.4 }, '-=0.25')
          .from('.hero-burger', { x: 90, y: 30, scale: 0.85, opacity: 0, rotate: 6, duration: 0.75, ease: 'back.out(1.4)' }, '-=0.65')
          .from('.hero-bucket', { x: -70, y: 60, scale: 0.82, opacity: 0, rotate: -10, duration: 0.7, ease: 'back.out(1.3)' }, '-=0.55')
          .from('.hero-fries', { x: 75, y: -50, scale: 0.8, opacity: 0, rotate: 16, duration: 0.65, ease: 'back.out(1.3)' }, '-=0.55')
          .from('.hero-pizza', { x: -60, y: -45, scale: 0.78, opacity: 0, rotate: -22, duration: 0.65, ease: 'back.out(1.3)' }, '-=0.55')
          .from('.hero-sticker', { scale: 0, rotate: -35, opacity: 0, stagger: 0.07, duration: 0.45, ease: 'back.out(2)' }, '-=0.45')

        // Scroll parallax depth on hero food layers
        gsap.to('.hero-burger', {
          yPercent: -14,
          rotate: -3,
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.8 },
        })
        gsap.to('.hero-bucket', {
          yPercent: -24,
          rotate: -12,
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
        })
        gsap.to('.hero-fries', {
          yPercent: -30,
          rotate: 18,
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.9 },
        })
        gsap.to('.hero-pizza', {
          yPercent: 18,
          rotate: 22,
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1.1 },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden paper-texture pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[94vh] lg:flex lg:items-center"
    >
      {/* Signature diagonal red & yellow editorial poster backdrop on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-0 right-0 bottom-0 w-[44%] bg-[#B7191D]"
        style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-24 right-[37%] h-32 w-32 rounded-full bg-[#F5C51B] opacity-90"
      />
      {/* Mobile golden accent slab */}
      <div
        aria-hidden="true"
        className="pointer-events-none lg:hidden absolute bottom-0 left-0 right-0 h-[36%] bg-[#F5C51B]"
        style={{ clipPath: 'polygon(0 18%, 100% 0, 100% 100%, 0 100%)' }}
      />

      {/* Decorative background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -left-8 bottom-6 font-display text-[22vw] lg:text-[14vw] leading-none text-[#171717]/[0.045] uppercase whitespace-nowrap"
      >
        CRISPY
      </div>

      {/* Floating studio spice accents */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-24 left-[44%] hidden md:block ${motionPaused ? '' : 'float-idle'}`}
        style={{ '--float-dur': '5.2s', '--float-rot': '-18deg' }}
      >
        <ChilliAccent className="w-12 h-12 drop-shadow-md" />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-12 left-[36%] hidden md:block ${motionPaused ? '' : 'float-idle'}`}
        style={{ '--float-dur': '4.4s', '--float-rot': '22deg', '--float-delay': '0.6s' }}
      >
        <BasilLeafAccent className="w-10 h-10" />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[18%] right-[6%] hidden lg:block ${motionPaused ? '' : 'float-idle'}`}
        style={{ '--float-dur': '5.8s', '--float-rot': '12deg', '--float-delay': '0.3s' }}
      >
        <TomatoSliceAccent className="w-14 h-14 drop-shadow-md" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* LEFT: Editorial Poster Typography */}
        <div className="lg:col-span-6 text-center lg:text-left">
          <div className="hero-badge inline-flex items-center gap-2 border-2 border-[#171717] bg-[#F5C51B] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717] shadow-poster-sm mb-5">
            <Flame className="h-4 w-4 text-[#B7191D] fill-[#B7191D]" />
            <span>Fresh Off The Cart • Starting ₹45</span>
          </div>

          <h1 className="font-display uppercase leading-[0.95] tracking-tight text-[#171717]">
            <span className="hero-line block text-[clamp(3.6rem,12.5vw,6.8rem)]">
              GOOD <span className="text-[#B7191D]">FOOD.</span>
            </span>
            <span className="hero-line mt-2 sm:mt-3 block text-[clamp(3.6rem,12vw,6.8rem)]">
              <span className="font-playful font-bold lowercase text-[#B7191D] mr-2.5">big</span>
              <span
                className="relative inline-block bg-[#F5C51B] px-3.5 py-1 text-[#171717] border-3 border-[#171717] shadow-poster-red -rotate-1 leading-[0.92]"
              >
                CRAVINGS.
              </span>
            </span>
          </h1>

          <p className="hero-copy mx-auto lg:mx-0 mt-6 max-w-lg text-base sm:text-lg font-medium leading-relaxed text-[#171717]/85">
            {SITE_CONFIG.subTagline}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <motion.button
              type="button"
              onClick={() => scrollTo('#menu')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              data-cursor="CRAVE"
              className="hero-cta btn-poster w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border-3 border-[#171717] bg-[#B7191D] px-8 py-4 font-display text-xl uppercase tracking-wider text-white shadow-poster-dark hover:bg-[#171717] hover:text-[#F5C51B]"
            >
              <span>Explore Menu</span>
              <ArrowDownRight className="h-5 w-5" strokeWidth={2.75} />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollTo('#location')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              data-cursor="LOCATE"
              className="hero-cta btn-poster w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border-3 border-[#171717] bg-[#F5C51B] px-7 py-4 font-display text-xl uppercase tracking-wider text-[#171717] shadow-poster-dark hover:bg-white"
            >
              <MapPin className="h-5 w-5 text-[#B7191D]" strokeWidth={2.5} />
              <span>Find Our Cart</span>
            </motion.button>
          </div>

          {/* Quick price highlights */}
          <div className="hero-copy mt-8 inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 border-t-2 border-[#171717]/15 pt-5 text-sm font-bold text-[#171717]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#B7191D]" />
              Chicken <strong className="font-display text-lg text-[#B7191D]">₹45</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#B7191D]" />
              Pizza <strong className="font-display text-lg text-[#B7191D]">₹109</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#B7191D]" />
              Burgers <strong className="font-display text-lg text-[#B7191D]">₹65</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#B7191D]" />
              Mojitos <strong className="font-display text-lg text-[#B7191D]">₹65</strong>
            </span>
          </div>
        </div>

        {/* RIGHT: Layered Hero Fast-Food Composition */}
        <div className="lg:col-span-6 relative mx-auto w-full max-w-[540px] aspect-[1/1] sm:aspect-[10/9]">
          {/* Bold circular yellow sunburst pedestal */}
          <div
            aria-hidden="true"
            className="absolute inset-[10%] rounded-full border-4 border-[#171717] bg-[#F5C51B] shadow-[10px_10px_0_#171717]"
          />
          {/* Subtle rotating dashed ring */}
          <div
            aria-hidden="true"
            className={`absolute inset-[4%] rounded-full border-2 border-dashed border-[#171717]/35 lg:border-white/50 ${
              motionPaused ? '' : 'animate-[spin_36s_linear_infinite]'
            }`}
          />

          {/* Pizza slice peeking top-left */}
          <div className="hero-pizza absolute top-[1%] left-[-4%] w-[44%] z-20 drop-shadow-[0_14px_18px_rgba(0,0,0,0.28)]">
            <img
              src="/images/pizza-slice.png"
              alt="Loaded cheesy pizza slice"
              width="360"
              height="360"
              className="w-full h-auto -rotate-12 select-none"
            />
          </div>

          {/* Grilled tikka wrap top-right */}
          <div className="hero-fries absolute top-[1%] right-[-5%] w-[43%] z-20 drop-shadow-[0_16px_22px_rgba(0,0,0,0.3)]">
            <img
              src="/images/wrap-rolled.png"
              alt="Fresh grilled masala chicken tikka wrap"
              width="380"
              height="325"
              className="w-full h-auto rotate-12 select-none"
            />
          </div>

          {/* Yellow chicken bucket lower-left */}
          <div className="hero-bucket absolute bottom-[2%] left-[-6%] w-[48%] z-30 drop-shadow-[0_18px_24px_rgba(0,0,0,0.34)]">
            <img
              src="/images/chicken-bucket.png"
              alt="Golden yellow fried chicken bucket"
              width="420"
              height="420"
              className="w-full h-auto -rotate-6 select-none"
            />
          </div>

          {/* Center-right towering crispy chicken burger (LCP candidate) */}
          <div className="hero-burger absolute bottom-[12%] right-[-2%] w-[68%] z-30 drop-shadow-[0_22px_28px_rgba(0,0,0,0.36)]">
            <img
              src="/images/hero-burger.png"
              alt="Towering crispy fried chicken burger with melted cheese and fresh lettuce"
              width="620"
              height="620"
              fetchPriority="high"
              loading="eager"
              className="w-full h-auto select-none"
            />
          </div>

          {/* Editorial Price Callout Stickers */}
          <div className="hero-sticker absolute top-[46%] left-[-2%] z-40 border-3 border-[#171717] bg-white px-3 py-1.5 -rotate-8 shadow-poster-sm">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#B7191D]">Bucket Bites</div>
            <div className="font-display text-2xl leading-none text-[#171717]">₹45</div>
          </div>

          <div className="hero-sticker absolute bottom-[3%] right-[6%] z-40 flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border-3 border-[#171717] bg-[#B7191D] text-white rotate-12 shadow-poster-dark">
            <span className="font-playful text-[11px] font-bold uppercase leading-none text-[#F5C51B]">Hot &amp;</span>
            <span className="font-display text-xl sm:text-2xl leading-none tracking-wide">FRESH</span>
            <span className="text-[10px] font-bold leading-none mt-0.5">DAILY</span>
          </div>
        </div>
      </div>

      {/* Bottom zigzag transition strip */}
      <div className="absolute bottom-0 left-0 right-0 zigzag-dark-top pointer-events-none" aria-hidden="true" />
    </section>
  )
}
