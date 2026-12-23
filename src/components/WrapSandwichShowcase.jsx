import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Flame } from 'lucide-react'
import { BasilLeafAccent, TomatoSliceAccent } from './BrandMark'

gsap.registerPlugin(ScrollTrigger)

export function WrapSandwichShowcase({ onJumpToMenu }) {
  const sectionRef = useRef(null)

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

        // Tortilla wrap unfolds -> rolls tightly -> final stuffed wrap slides in!
        tl.fromTo(
          '.wrap-tortilla-disc',
          { scale: 0.9, rotate: -15, opacity: 0.95 },
          { scale: 0.45, rotate: 18, opacity: 0.12, duration: 0.35, ease: 'power2.in' },
          0
        )
        tl.fromTo(
          '.wrap-filling-pill',
          { y: -15, opacity: 0.9 },
          { y: 0, opacity: 0, stagger: 0.04, duration: 0.25, ease: 'power2.out' },
          0.1
        )
        tl.fromTo(
          '.wrap-final-photo',
          { x: -70, rotate: -10, scale: 0.88, opacity: 0.9 },
          { x: 0, rotate: -2, scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.4)' },
          0.2
        )

        // Sandwich layers glide into position opposite side
        tl.fromTo(
          '.sandwich-hero-photo',
          { x: 130, rotate: 10, scale: 0.84, opacity: 0 },
          { x: 0, rotate: 2, scale: 1, opacity: 1, duration: 0.42, ease: 'back.out(1.3)' },
          0.3
        )
        tl.fromTo(
          '.sandwich-layer-tag',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.07, duration: 0.26, ease: 'power2.out' },
          0.46
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="showcase-wrap"
      ref={sectionRef}
      className="relative overflow-hidden paper-texture py-24 sm:py-32 border-t-3 border-[#171717]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 border-2 border-[#171717] bg-[#171717] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#F5C51B] shadow-poster-sm mb-3">
              <Flame className="h-4 w-4 text-[#B7191D] fill-[#B7191D]" />
              <span>05 • Rolled &amp; Toasted</span>
            </div>
            <h2 className="leading-[0.9] uppercase">
              <span className="font-display text-[clamp(2.8rem,8.5vw,5rem)] text-[#B7191D] mr-2">
                WRAP &amp;
              </span>
              <span className="font-playful font-bold lowercase text-[clamp(2.8rem,8.5vw,4.8rem)] text-[#F5C51B] drop-shadow-[3px_3px_0_#171717]">
                sandwich
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base font-medium text-[#171717]/80">
            Smoky tikka wrapped tight in warm toasted tortilla, paired with golden loaded
            sandwiches layered fresh to order.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* CARD A: Tortilla Wrap Roll Sequence */}
          <div className="relative border-3 border-[#171717] bg-[#171717] text-white p-7 sm:p-10 shadow-poster-red overflow-hidden">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F5C51B]">
                  Rolled Fresh
                </span>
                <h3 className="font-display text-4xl sm:text-5xl uppercase leading-none mt-1">
                  Tikka <span className="text-[#F5C51B]">Wraps</span>
                </h3>
              </div>
              <span className="border-2 border-[#171717] bg-[#F5C51B] px-3 py-1 font-display text-xl text-[#171717]">
                ₹99–₹119
              </span>
            </div>

            {/* Animated Tortilla Unfold -> Roll -> Finished Wrap Stage */}
            <div className="relative h-[280px] sm:h-[310px] flex items-center justify-center my-4">
              {/* Unfolded tortilla base fading/folding away */}
              <div
                aria-hidden="true"
                className="wrap-tortilla-disc absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border-4 border-[#D9A75A] bg-[#F2D194] flex flex-col items-center justify-center gap-2 p-6 shadow-inner"
              >
                <span className="wrap-filling-pill px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-[#B7191D] text-white">
                  Masala Tikka
                </span>
                <span className="wrap-filling-pill px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-[#1B8A3E] text-white">
                  Crisp Lettuce
                </span>
                <span className="wrap-filling-pill px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-white text-[#171717]">
                  Creamy Mayo
                </span>
              </div>

              {/* Finished rolled wrap sliding in */}
              <img
                src="/images/wrap-rolled.png"
                alt="Grilled masala chicken tikka wrap cut diagonally showing juicy fillings"
                width="420"
                height="420"
                className="wrap-final-photo relative z-10 max-h-[270px] sm:max-h-[300px] w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.55)]"
              />
            </div>

            <div className="space-y-2 border-t-2 border-white/15 pt-4 text-sm font-semibold">
              <div className="flex justify-between">
                <span>Crispy Chicken Wrap</span>
                <span className="font-display text-lg text-[#F5C51B]">₹99</span>
              </div>
              <div className="flex justify-between">
                <span>Masala Chicken Tikka Wrap</span>
                <span className="font-display text-lg text-[#F5C51B]">₹109</span>
              </div>
              <div className="flex justify-between">
                <span>Malai Chicken Kebab Wrap</span>
                <span className="font-display text-lg text-[#F5C51B]">₹119</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onJumpToMenu('burger-wrap')}
              data-cursor="WRAP"
              className="btn-poster mt-6 inline-flex items-center gap-2 border-2 border-white bg-[#F5C51B] px-5 py-2.5 font-display text-base uppercase tracking-wider text-[#171717] hover:bg-white"
            >
              <span>View Wrap Menu</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* CARD B: Layered Sandwich Showcase */}
          <div className="relative border-3 border-[#171717] bg-white text-[#171717] p-7 sm:p-10 shadow-poster-yellow overflow-hidden">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B7191D]">
                  Stacked &amp; Toasted
                </span>
                <h3 className="font-display text-4xl sm:text-5xl uppercase leading-none mt-1">
                  Loaded <span className="text-[#B7191D]">Sandwiches</span>
                </h3>
              </div>
              <span className="border-2 border-[#171717] bg-[#B7191D] px-3 py-1 font-display text-xl text-white">
                ₹69–₹109
              </span>
            </div>

            {/* Layered Sandwich Stage */}
            <div className="relative h-[280px] sm:h-[310px] flex items-center justify-center my-4">
              <div
                aria-hidden="true"
                className="absolute h-56 w-56 sm:h-64 sm:w-64 rounded-full bg-[#F5C51B]/85 border-3 border-[#171717]"
              />
              <div aria-hidden="true" className="absolute top-2 left-2 z-20">
                <BasilLeafAccent className="w-11 h-11 -rotate-12" />
              </div>
              <div aria-hidden="true" className="absolute bottom-3 right-3 z-20">
                <TomatoSliceAccent className="w-11 h-11" />
              </div>

              <img
                src="/images/sandwich-sub.png"
                alt="Toasted chicken tikka and melted cheese loaded sub sandwich"
                width="460"
                height="360"
                loading="lazy"
                className="sandwich-hero-photo relative z-10 w-[92%] max-w-[390px] h-auto object-contain drop-shadow-[0_18px_22px_rgba(23,23,23,0.3)]"
              />

              {/* Layer callout badges animating in */}
              <div className="sandwich-layer-tag absolute top-4 right-2 z-30 border-2 border-[#171717] bg-[#F5C51B] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider shadow-poster-sm">
                Melted Cheddar
              </div>
              <div className="sandwich-layer-tag absolute bottom-4 left-2 z-30 border-2 border-[#171717] bg-[#171717] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-poster-sm">
                Toasted Crust
              </div>
            </div>

            <div className="space-y-2 border-t-2 border-[#171717]/15 pt-4 text-sm font-semibold">
              <div className="flex justify-between">
                <span>Cheese &amp; Corn Sandwich</span>
                <span className="font-display text-lg text-[#B7191D]">₹69</span>
              </div>
              <div className="flex justify-between">
                <span>Mix Veg Mayo Sandwich</span>
                <span className="font-display text-lg text-[#B7191D]">₹79</span>
              </div>
              <div className="flex justify-between">
                <span>Classic Chicken &amp; Cheese / Signature Tikka</span>
                <span className="font-display text-lg text-[#B7191D]">₹99 / ₹109</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onJumpToMenu('sandwich')}
              data-cursor="TOAST"
              className="btn-poster mt-6 inline-flex items-center gap-2 border-3 border-[#171717] bg-[#B7191D] px-5 py-2.5 font-display text-base uppercase tracking-wider text-white shadow-poster-sm hover:bg-[#171717] hover:text-[#F5C51B]"
            >
              <span>View Sandwich Menu</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
