import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Flame, Layers } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const BURGER_LAYERS = [
  { id: 'bun-top', label: 'Toasted Sesame Top Bun', src: '/images/burger-bun-top.png', ySpread: -185, z: 50, cls: 'w-[240px] sm:w-[330px]' },
  { id: 'sauce', label: 'Signature Spicy Mayo Drizzle', isSauce: true, ySpread: -115, z: 45 },
  { id: 'lettuce', label: 'Crisp Iceberg Lettuce', src: '/images/burger-lettuce.png', ySpread: -65, z: 40, cls: 'w-[255px] sm:w-[350px]' },
  { id: 'cheese', label: 'Melted Cheddar Cheese', src: '/images/burger-cheese.png', ySpread: -10, z: 35, cls: 'w-[245px] sm:w-[335px]' },
  { id: 'patty', label: 'Extra-Crispy Chicken Fillet', src: '/images/burger-patty.png', ySpread: 55, z: 30, cls: 'w-[255px] sm:w-[350px]' },
  { id: 'bun-bottom', label: 'Soft Toasted Bottom Bun', src: '/images/burger-bun-bottom.png', ySpread: 130, z: 20, cls: 'w-[228px] sm:w-[310px]' },
]

export function BurgerShowcase({ onJumpToMenu }) {
  const sectionRef = useRef(null)
  const [exploded, setExploded] = useState(false)
  const [activeLayerIdx, setActiveLayerIdx] = useState(5)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center 42%',
            scrub: 0.65,
            onUpdate: (self) => {
              const p = self.progress
              if (p < 0.2) setActiveLayerIdx(5)
              else if (p < 0.36) setActiveLayerIdx(4)
              else if (p < 0.52) setActiveLayerIdx(3)
              else if (p < 0.68) setActiveLayerIdx(2)
              else if (p < 0.84) setActiveLayerIdx(1)
              else setActiveLayerIdx(0)
            },
          },
        })

        // Bottom bun rises firmly first
        tl.fromTo(
          '.burger-layer-bun-bottom',
          { y: 180, opacity: 0, scale: 0.85 },
          { y: 84, opacity: 1, scale: 1, duration: 0.25, ease: 'power3.out' },
          0
        )
        // Crispy chicken patty drops onto bottom bun with impact
        tl.fromTo(
          '.burger-layer-patty',
          { y: -220, opacity: 0, rotate: -6, scale: 0.9 },
          { y: 36, opacity: 1, rotate: 0, scale: 1, duration: 0.26, ease: 'bounce.out' },
          0.16
        )
        // Melted cheese slides in from left
        tl.fromTo(
          '.burger-layer-cheese',
          { x: -180, y: -12, opacity: 0, rotate: -10 },
          { x: 0, y: -6, opacity: 1, rotate: 0, duration: 0.24, ease: 'power3.out' },
          0.32
        )
        // Fresh lettuce flutters down
        tl.fromTo(
          '.burger-layer-lettuce',
          { y: -190, x: 70, opacity: 0, rotate: 8 },
          { y: -38, x: 0, opacity: 1, rotate: 0, duration: 0.25, ease: 'power2.out' },
          0.46
        )
        // Spicy sauce drizzle ribbon pops in
        tl.fromTo(
          '.burger-layer-sauce',
          { scaleX: 0, opacity: 0, y: -62 },
          { scaleX: 1, opacity: 1, y: -62, duration: 0.2, ease: 'back.out(1.7)' },
          0.6
        )
        // Toasted sesame top bun lands on top with satisfying bounce!
        tl.fromTo(
          '.burger-layer-bun-top',
          { y: -260, opacity: 0, rotate: 7 },
          { y: -104, opacity: 1, rotate: 0, duration: 0.28, ease: 'bounce.out' },
          0.72
        )

        // Subtle celebratory squash & bounce of completed stack
        tl.to('.burger-stack-wrap', { scaleY: 0.95, scaleX: 1.03, duration: 0.06, ease: 'power2.in' }, 0.96)
        tl.to('.burger-stack-wrap', { scaleY: 1, scaleX: 1, duration: 0.08, ease: 'back.out(2)' }, 0.99)
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Interactive manual explode/stack override button
  const handleToggleExplode = () => {
    const next = !exploded
    setExploded(next)
    BURGER_LAYERS.forEach((layer) => {
      const targetY = next
        ? layer.ySpread
        : layer.id === 'bun-top'
        ? -104
        : layer.id === 'sauce'
        ? -62
        : layer.id === 'lettuce'
        ? -38
        : layer.id === 'cheese'
        ? -6
        : layer.id === 'patty'
        ? 36
        : 84
      gsap.to(`.burger-layer-${layer.id}`, {
        y: targetY,
        duration: 0.45,
        ease: next ? 'power3.out' : 'bounce.out',
      })
    })
  }

  return (
    <section
      id="showcase-burger"
      ref={sectionRef}
      className="relative overflow-hidden paper-texture py-24 sm:py-32"
    >
      {/* Giant subtle editorial watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 left-1/2 -translate-x-1/2 font-display text-[22vw] leading-none text-[#B7191D]/[0.05] uppercase whitespace-nowrap"
      >
        STACKED
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* LEFT: Story & Layer Progress Rail */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 border-2 border-[#171717] bg-[#F5C51B] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717] shadow-poster-sm mb-4">
              <Flame className="h-4 w-4 text-[#B7191D] fill-[#B7191D]" />
              <span>03 • Built Layer By Layer</span>
            </div>

            <h2 className="leading-[0.86] uppercase">
              <span className="block font-display text-[clamp(3.4rem,10.5vw,5.8rem)] text-[#B7191D]">
                BURGER
              </span>
              <span className="block font-playful font-bold lowercase text-[clamp(3.2rem,9.5vw,5rem)] text-[#F5C51B] drop-shadow-[3px_3px_0_#171717] -mt-2">
                perfection
              </span>
            </h2>

            <p className="mt-5 max-w-md text-base sm:text-lg font-medium text-[#171717]/85">
              Every single BOB burger is built hot to order — toasted sesame bun, crisp lettuce,
              molten cheddar, thick crunchy fillet &amp; spicy signature sauce.
            </p>

            {/* Live layer assembly list */}
            <ol className="mt-6 space-y-2 border-l-4 border-[#B7191D] pl-4">
              {[...BURGER_LAYERS].reverse().map((layer, revIdx) => {
                const originalIdx = BURGER_LAYERS.length - 1 - revIdx
                const isBuilt = originalIdx >= activeLayerIdx
                return (
                  <li
                    key={layer.id}
                    className={`flex items-center gap-2.5 text-sm font-bold transition-colors ${
                      isBuilt ? 'text-[#171717]' : 'text-[#171717]/35'
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full border border-[#171717] transition-colors ${
                        isBuilt ? 'bg-[#F5C51B]' : 'bg-transparent'
                      }`}
                    />
                    <span>{layer.label}</span>
                  </li>
                )
              })}
            </ol>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleToggleExplode}
                className="btn-poster inline-flex items-center gap-2 border-3 border-[#171717] bg-white px-5 py-3 font-display text-base uppercase tracking-wider text-[#171717] shadow-poster-sm hover:bg-[#F5C51B]"
              >
                <Layers className="h-4 w-4 text-[#B7191D]" />
                <span>{exploded ? 'Stack Burger' : 'Explode Layers'}</span>
              </button>

              <button
                type="button"
                onClick={() => onJumpToMenu('burger-wrap')}
                data-cursor="BITE"
                className="btn-poster inline-flex items-center gap-2 border-3 border-[#171717] bg-[#B7191D] px-6 py-3 font-display text-base uppercase tracking-wider text-white shadow-poster-dark hover:bg-[#171717] hover:text-[#F5C51B]"
              >
                <span>Burgers From ₹65</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* RIGHT: Interactive 6-Layer Photorealistic Burger Stage */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative flex items-center justify-center min-h-[430px] sm:min-h-[540px]">
            {/* Bold yellow/red poster plate behind burger */}
            <div
              aria-hidden="true"
              className="absolute h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] rounded-full border-4 border-[#171717] bg-[#F5C51B] shadow-[10px_10px_0_#B7191D]"
            />

            <div className="burger-stack-wrap relative w-full h-[380px] sm:h-[460px] flex items-center justify-center">
              {BURGER_LAYERS.map((layer) => (
                <div
                  key={layer.id}
                  className={`burger-layer-${layer.id} absolute flex items-center justify-center will-change-transform`}
                  style={{ zIndex: layer.z }}
                >
                  {layer.isSauce ? (
                    <svg
                      viewBox="0 0 320 44"
                      className="w-[215px] sm:w-[295px] h-auto drop-shadow-md"
                      aria-hidden="true"
                    >
                      <path
                        d="M14 14 Q45 4 78 16 Q112 28 148 12 Q188 -2 222 15 Q260 32 306 12 Q292 26 270 30 Q248 44 234 26 Q204 20 176 34 Q158 46 144 24 Q108 26 84 36 Q66 44 54 24 Q28 24 14 14Z"
                        fill="#E54D2E"
                        stroke="#B7191D"
                        strokeWidth="2"
                      />
                      <path
                        d="M36 15 Q82 8 124 18 Q166 26 218 14 Q256 6 286 15"
                        stroke="#F5C51B"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.85"
                      />
                    </svg>
                  ) : (
                    <img
                      src={layer.src}
                      alt={layer.label}
                      width="380"
                      height="180"
                      loading="lazy"
                      className={`${layer.cls} h-auto select-none drop-shadow-[0_10px_14px_rgba(23,23,23,0.3)]`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Price Stamp */}
            <div className="absolute bottom-6 right-4 sm:right-10 z-50 border-3 border-[#171717] bg-[#171717] px-4 py-2.5 text-white rotate-6 shadow-poster-yellow">
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#F5C51B]">
                BOB Crispy Chicken
              </div>
              <div className="font-display text-3xl leading-none">₹90</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
