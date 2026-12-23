import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Flame } from 'lucide-react'
import { BasilLeafAccent, CheeseWedgeAccent, TomatoSliceAccent } from './BrandMark'

gsap.registerPlugin(ScrollTrigger)

// Mathematically exact 60° pie wedges with matching radial outward bisector vectors
const SLICES = Array.from({ length: 6 }, (_, i) => {
  const startDeg = i * 60 - 90
  const endDeg = (i + 1) * 60 - 90
  const midDeg = (startDeg + endDeg) / 2
  const rad = (deg) => (deg * Math.PI) / 180
  const r = 68 // extends beyond pizza edge so golden crust is never clipped
  const p = (deg) => `${(50 + r * Math.cos(rad(deg))).toFixed(2)}% ${(50 + r * Math.sin(rad(deg))).toFixed(2)}%`
  const distance = 22
  return {
    id: i,
    dx: Math.round(Math.cos(rad(midDeg)) * distance),
    dy: Math.round(Math.sin(rad(midDeg)) * distance),
    midDeg,
    clip: `polygon(50% 50%, ${p(startDeg)}, ${p(midDeg)}, ${p(endDeg)})`,
  }
})

export function PizzaShowcase({ onJumpToMenu }) {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'center 42%',
            scrub: 0.65,
          },
        })

        // Subtle editorial breathing + full separation so slices open symmetrically
        tl.to(
          '.pizza-wheel',
          { rotate: 8, scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' },
          0
        )

        // Slices radially separate from the center!
        SLICES.forEach((s, idx) => {
          tl.to(
            `.pizza-slice-${idx}`,
            { x: s.dx, y: s.dy, duration: 0.55, ease: 'power2.out' },
            0.35
          )
        })

        // Golden cheese pull strands stretch between separating slices
        tl.fromTo(
          '.cheese-pull-web',
          { scale: 0.2, opacity: 0 },
          { scale: 1.05, opacity: 1, duration: 0.45, ease: 'power2.out' },
          0.38
        )

        // Fresh toppings & basil animate into outer orbit
        tl.fromTo(
          '.pizza-topping-orbit',
          { scale: 0, opacity: 0, rotate: -40 },
          { scale: 1, opacity: 1, rotate: 0, stagger: 0.06, duration: 0.35, ease: 'back.out(1.7)' },
          0.42
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="showcase-pizza"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#B7191D] text-white py-24 sm:py-32 border-t-3 border-[#171717]"
    >
      {/* Bold yellow diagonal energy corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#F5C51B] border-4 border-[#171717]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 zigzag-cream-top"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* LEFT: Exploding Interactive Pizza Wheel */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[380px] sm:min-h-[520px]">
            {/* Warm cream poster halo */}
            <div
              aria-hidden="true"
              className="absolute h-[290px] w-[290px] sm:h-[430px] sm:w-[430px] rounded-full bg-[#F5F1E9] border-4 border-[#171717] shadow-[10px_10px_0_#171717]"
            />

            {/* Orbiting Basil, Tomato & Cheese Accents */}
            <div className="pizza-topping-orbit absolute top-6 left-6 sm:left-16 z-30">
              <BasilLeafAccent className="w-14 h-14 -rotate-12 drop-shadow-md" />
            </div>
            <div className="pizza-topping-orbit absolute top-8 right-4 sm:right-14 z-30">
              <TomatoSliceAccent className="w-14 h-14 drop-shadow-md" />
            </div>
            <div className="pizza-topping-orbit absolute bottom-8 left-4 sm:left-12 z-30">
              <CheeseWedgeAccent className="w-16 h-16 -rotate-12 drop-shadow-md" />
            </div>
            <div className="pizza-topping-orbit absolute bottom-10 right-6 sm:right-16 z-30">
              <BasilLeafAccent className="w-12 h-12 rotate-45 drop-shadow-md" />
            </div>

            {/* Pizza Assembly Container */}
            <div className="pizza-wheel relative w-[260px] h-[260px] sm:w-[390px] sm:h-[390px] z-20">
              {/* Stretchy golden mozzarella cheese web revealed as slices pull apart */}
              <svg
                viewBox="0 0 300 300"
                className="cheese-pull-web absolute inset-0 w-full h-full z-10 pointer-events-none"
                aria-hidden="true"
              >
                <g fill="#F5C51B">
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <g key={deg} transform={`rotate(${deg} 150 150)`}>
                      <path d="M142 150 Q148 92 146 34 Q150 28 154 34 Q152 92 158 150 Z" opacity="0.94" />
                      <path d="M147 132 Q149 85 151 42" stroke="#FFF3B0" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
                    </g>
                  ))}
                  <circle cx="150" cy="150" r="24" opacity="0.95" />
                  <circle cx="150" cy="150" r="13" fill="#FFF3B0" opacity="0.75" />
                </g>
              </svg>

              {/* 6 Real Photo Pizza Wedges separating outward */}
              {SLICES.map((slice, idx) => (
                <div
                  key={slice.id}
                  className={`pizza-slice-${idx} absolute inset-0 z-20 will-change-transform`}
                  style={{ clipPath: slice.clip }}
                >
                  <img
                    src="/images/pizza-whole.png"
                    alt={idx === 0 ? 'Loaded chicken and cheese pizza pulling apart into slices' : ''}
                    aria-hidden={idx !== 0}
                    width="420"
                    height="420"
                    className="w-full h-full object-contain drop-shadow-[0_12px_16px_rgba(23,23,23,0.3)]"
                  />
                </div>
              ))}
            </div>

            {/* Thin crust promo stamp */}
            <div className="absolute -bottom-2 sm:bottom-2 right-2 sm:right-6 z-40 border-3 border-[#171717] bg-[#F5C51B] px-4 py-2.5 text-[#171717] rotate-6 shadow-poster-dark">
              <div className="font-playful text-xs font-bold leading-none">Make it a Thin crust</div>
              <div className="font-display text-2xl sm:text-3xl leading-none mt-0.5">
                + JUST <span className="text-[#B7191D]">₹20</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Typography & Menu Callouts */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 border-2 border-[#171717] bg-[#F5C51B] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717] shadow-poster-sm mb-4">
              <Flame className="h-4 w-4 text-[#B7191D] fill-[#B7191D]" />
              <span>02 • Cheese Pull</span>
            </div>

            <h2 className="leading-[0.86] uppercase">
              <span className="block font-display text-[clamp(3.6rem,11vw,6.2rem)] text-white">
                PIZZA
              </span>
              <span className="block font-playful font-bold lowercase text-[clamp(3.4rem,10.5vw,5.6rem)] text-[#F5C51B] drop-shadow-[3px_3px_0_#171717] -mt-2">
                fiesta
              </span>
            </h2>

            <p className="mt-5 max-w-md text-base sm:text-lg font-medium text-white/90">
              Bubbling golden mozzarella, bold masala keema, smoky pepper BBQ chicken &amp; sweet
              corn classics — watch every slice break free as you scroll.
            </p>

            <div className="mt-7 border-t-3 border-white/30 divide-y-2 divide-white/15">
              <div className="flex items-center justify-between py-3">
                <span className="font-bold">Corn &amp; Cheese Pizza</span>
                <span className="font-display text-2xl text-[#F5C51B]">₹109</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="font-bold">Veggie Volcano Pizza</span>
                <span className="font-display text-2xl text-[#F5C51B]">₹149</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="font-bold">Pepper Barbeque Chicken Pizza</span>
                <span className="font-display text-2xl text-[#F5C51B]">₹169</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="font-bold">Chicken Overloaded Pizza</span>
                <span className="font-display text-2xl text-[#F5C51B]">₹189</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onJumpToMenu('pizza-fiesta')}
              data-cursor="SLICE"
              className="btn-poster mt-7 inline-flex items-center gap-2 border-3 border-[#171717] bg-[#F5C51B] px-7 py-3.5 font-display text-lg uppercase tracking-wider text-[#171717] shadow-poster-dark hover:bg-white"
            >
              <span>Explore All 7 Pizzas</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
