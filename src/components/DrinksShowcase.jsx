import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Droplets, IceCreamBowl, Sparkles } from 'lucide-react'
import { BasilLeafAccent } from './BrandMark'

gsap.registerPlugin(ScrollTrigger)

const MOCKTAIL_FLAVORS = [
  { id: 'blue', name: 'Blue Lagoon Mojito', price: '₹69', color: '#0284C7', img: '/images/drink-blue-mojito.png' },
  { id: 'green', name: 'Green Apple Mojito', price: '₹65', color: '#1B8A3E', img: '/images/drink-green-mojito.png' },
  { id: 'watermelon', name: 'Watermelon Mojito', price: '₹65', color: '#DC2626', img: '/images/drink-watermelon-mojito.png' },
]

const SHAKE_FLAVORS = [
  { id: 'choco', name: 'Choco Brownie Shake', price: '₹99', color: '#5C3A21', img: '/images/drink-choco-shake.png' },
  { id: 'strawberry', name: 'Strawberry Milk Shake', price: '₹90', color: '#DB2777', img: '/images/drink-strawberry-shake.png' },
]

export function DrinksShowcase({ onJumpToMenu }) {
  const sectionRef = useRef(null)
  const [mocktailIdx, setMocktailIdx] = useState(0)
  const [shakeIdx, setShakeIdx] = useState(0)

  const activeMocktail = MOCKTAIL_FLAVORS[mocktailIdx]
  const activeShake = SHAKE_FLAVORS[shakeIdx]

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center 42%',
            scrub: 0.6,
          },
        })

        // Glasses slide in from opposite directions
        tl.fromTo(
          '.drink-card-mocktail',
          { x: -110, opacity: 0, rotate: -5 },
          { x: 0, opacity: 1, rotate: 0, duration: 0.4, ease: 'power3.out' },
          0
        )
        tl.fromTo(
          '.drink-card-shake',
          { x: 110, opacity: 0, rotate: 5 },
          { x: 0, opacity: 1, rotate: 0, duration: 0.4, ease: 'power3.out' },
          0.08
        )

        // Liquid fill bars rising inside both cards
        tl.fromTo(
          '.drink-liquid-fill',
          { scaleY: 0 },
          { scaleY: 1, duration: 0.45, ease: 'power2.out' },
          0.18
        )

        // Ice cubes / fruit drops fall down into drinks
        tl.fromTo(
          '.drink-drop-piece',
          { y: -120, opacity: 0, rotate: -45 },
          { y: 0, opacity: 1, rotate: 18, stagger: 0.06, duration: 0.35, ease: 'bounce.out' },
          0.32
        )

        // Splash rings radiate around glasses
        tl.fromTo(
          '.drink-splash-ring',
          { scale: 0.4, opacity: 0 },
          { scale: 1.05, opacity: 1, stagger: 0.08, duration: 0.32, ease: 'power2.out' },
          0.46
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="showcase-drinks"
      ref={sectionRef}
      className="relative overflow-hidden border-t-3 border-[#171717]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT PANEL: MOCKTAIL MANIA (Crisp White + Spicy Red Accent) */}
        <div className="drink-card-mocktail relative paper-white px-6 py-20 sm:px-10 lg:px-14 overflow-hidden lg:border-r-3 border-[#171717]">
          {/* Animated splash rings */}
          <div
            aria-hidden="true"
            className="drink-splash-ring pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border-4 border-dashed border-[#B7191D]/25"
          />

          <div className="relative z-10 max-w-lg mx-auto">
            <div className="inline-flex items-center gap-2 border-2 border-[#171717] bg-[#B7191D] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-poster-sm mb-4">
              <Droplets className="h-4 w-4 text-[#F5C51B]" />
              <span>04A • Fizz &amp; Chill</span>
            </div>

            <h2 className="leading-[0.86] uppercase">
              <span className="block font-display text-[clamp(3rem,8.5vw,4.8rem)] text-[#B7191D]">
                MOCKTAIL
              </span>
              <span className="block font-playful font-bold lowercase text-[clamp(2.8rem,8vw,4.4rem)] text-[#F5C51B] drop-shadow-[3px_3px_0_#171717] -mt-1.5">
                mania
              </span>
            </h2>

            {/* Interactive Glass Stage with rising liquid fill */}
            <div className="relative my-8 flex items-end justify-center h-[320px] sm:h-[360px]">
              {/* Back liquid fill level indicator */}
              <div
                aria-hidden="true"
                className="drink-liquid-fill absolute bottom-0 w-56 h-56 sm:w-64 sm:h-64 rounded-full origin-bottom border-3 border-[#171717] opacity-90 transition-colors duration-300"
                style={{ backgroundColor: activeMocktail.color }}
              />

              {/* Dropping ice cube accents */}
              <div
                aria-hidden="true"
                className="drink-drop-piece absolute top-4 left-12 h-8 w-8 rounded-md border-2 border-[#171717] bg-white/90 rotate-12 shadow-poster-sm"
              />
              <div
                aria-hidden="true"
                className="drink-drop-piece absolute top-10 right-14 h-6 w-6 rounded-md border-2 border-[#171717] bg-white/90 -rotate-12 shadow-poster-sm"
              />
              <div aria-hidden="true" className="drink-drop-piece absolute top-16 left-6">
                <BasilLeafAccent className="w-10 h-10 -rotate-20" />
              </div>

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeMocktail.id}
                  src={activeMocktail.img}
                  alt={activeMocktail.name}
                  width="320"
                  height="380"
                  loading="lazy"
                  initial={{ y: 36, opacity: 0, scale: 0.88, rotate: -6 }}
                  animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ y: -24, opacity: 0, scale: 0.9, rotate: 6 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 h-[310px] sm:h-[350px] w-auto object-contain drop-shadow-[0_18px_22px_rgba(23,23,23,0.3)]"
                />
              </AnimatePresence>

              <div className="absolute bottom-3 right-4 z-20 border-3 border-[#171717] bg-white px-3.5 py-1.5 shadow-poster-sm rotate-3">
                <div className="text-[10px] font-bold uppercase text-[#171717]/70">Chilled</div>
                <div className="font-display text-2xl leading-none text-[#B7191D]">
                  {activeMocktail.price}
                </div>
              </div>
            </div>

            {/* Flavor Switcher */}
            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Mocktail flavors">
              {MOCKTAIL_FLAVORS.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={mocktailIdx === idx}
                  onClick={() => setMocktailIdx(idx)}
                  className={`border-2 border-[#171717] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider transition-all ${
                    mocktailIdx === idx
                      ? 'bg-[#171717] text-[#F5C51B] shadow-poster-sm -translate-y-0.5'
                      : 'bg-white text-[#171717] hover:bg-[#F5C51B]'
                  }`}
                >
                  {f.name.replace(' Mojito', '')}
                </button>
              ))}
            </div>

            <p className="text-sm sm:text-base font-medium text-[#171717]/80 mb-5">
              8 ice-cold mojitos from Orange &amp; Watermelon (₹65) to Virgin, Green Mint, Blue
              Lagoon, Pina Colada &amp; Passion Fruit (₹69).
            </p>

            <button
              type="button"
              onClick={() => onJumpToMenu('mocktail-mania')}
              data-cursor="SIP"
              className="btn-poster inline-flex items-center gap-2 border-3 border-[#171717] bg-[#B7191D] px-6 py-3 font-display text-base uppercase tracking-wider text-white shadow-poster-dark hover:bg-[#171717] hover:text-[#F5C51B]"
            >
              <span>All 8 Mocktails</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: CLASSIC MILKSHAKES (Bold Golden Yellow Energy) */}
        <div className="drink-card-shake relative bg-[#F5C51B] px-6 py-20 sm:px-10 lg:px-14 overflow-hidden border-t-3 lg:border-t-0 border-[#171717]">
          <div
            aria-hidden="true"
            className="drink-splash-ring pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border-4 border-dashed border-[#171717]/25"
          />

          <div className="relative z-10 max-w-lg mx-auto">
            <div className="inline-flex items-center gap-2 border-2 border-[#171717] bg-[#171717] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#F5C51B] shadow-poster-sm mb-4">
              <IceCreamBowl className="h-4 w-4 text-[#F5C51B]" />
              <span>04B • Thick &amp; Creamy</span>
            </div>

            <h2 className="leading-[0.86] uppercase">
              <span className="block font-display text-[clamp(3rem,8.5vw,4.8rem)] text-[#B7191D]">
                CLASSIC MILK
              </span>
              <span className="block font-playful font-bold lowercase text-[clamp(2.8rem,8vw,4.4rem)] text-white drop-shadow-[3px_3px_0_#171717] -mt-1.5">
                shake
              </span>
            </h2>

            {/* Interactive Shake Glass Stage */}
            <div className="relative my-8 flex items-end justify-center h-[320px] sm:h-[360px]">
              <div
                aria-hidden="true"
                className="drink-liquid-fill absolute bottom-0 w-56 h-56 sm:w-64 sm:h-64 rounded-full origin-bottom border-3 border-[#171717] bg-white"
              />

              {/* Dropping chocolate / berry sparkles */}
              <div
                aria-hidden="true"
                className="drink-drop-piece absolute top-6 right-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#171717] bg-[#B7191D] text-[#F5C51B]"
              >
                <Sparkles className="h-4 w-4" />
              </div>

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeShake.id}
                  src={activeShake.img}
                  alt={activeShake.name}
                  width="320"
                  height="380"
                  loading="lazy"
                  initial={{ y: 36, opacity: 0, scale: 0.88, rotate: 6 }}
                  animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ y: -24, opacity: 0, scale: 0.9, rotate: -6 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 h-[310px] sm:h-[350px] w-auto object-contain drop-shadow-[0_18px_22px_rgba(23,23,23,0.34)]"
                />
              </AnimatePresence>

              <div className="absolute bottom-3 left-4 z-20 border-3 border-[#171717] bg-[#171717] px-3.5 py-1.5 text-white shadow-poster-red -rotate-3">
                <div className="text-[10px] font-bold uppercase text-[#F5C51B]">Thick Blend</div>
                <div className="font-display text-2xl leading-none">{activeShake.price}</div>
              </div>
            </div>

            {/* Flavor Switcher */}
            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Milkshake flavors">
              {SHAKE_FLAVORS.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={shakeIdx === idx}
                  onClick={() => setShakeIdx(idx)}
                  className={`border-2 border-[#171717] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider transition-all ${
                    shakeIdx === idx
                      ? 'bg-[#B7191D] text-white shadow-poster-sm -translate-y-0.5'
                      : 'bg-white text-[#171717] hover:bg-[#171717] hover:text-[#F5C51B]'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>

            <p className="text-sm sm:text-base font-bold text-[#171717]/85 mb-5">
              Mango, Strawberry, Pineapple, Blueberry, Blackcurrant, Butterscotch &amp; Cold Coffee
              (₹90), plus KitKat &amp; Choco Brownie (₹99).
            </p>

            <button
              type="button"
              onClick={() => onJumpToMenu('classic-milkshakes')}
              data-cursor="SHAKE"
              className="btn-poster inline-flex items-center gap-2 border-3 border-[#171717] bg-[#171717] px-6 py-3 font-display text-base uppercase tracking-wider text-[#F5C51B] shadow-poster-red hover:bg-[#B7191D] hover:text-white"
            >
              <span>All 9 Milkshakes</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
