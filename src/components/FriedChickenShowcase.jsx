import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flame, ArrowRight } from 'lucide-react'
import { ChilliAccent } from './BrandMark'

gsap.registerPlugin(ScrollTrigger)

const POPCORN_BURST = [
  { x: -155, y: -155, r: -38, s: 1.0, size: 78 },
  { x: -65, y: -205, r: 24, s: 1.12, size: 84 },
  { x: 40, y: -215, r: -22, s: 0.96, size: 74 },
  { x: 135, y: -165, r: 42, s: 1.06, size: 82 },
  { x: -185, y: -60, r: -65, s: 0.88, size: 68 },
  { x: 180, y: -70, r: 58, s: 0.9, size: 70 },
  { x: -115, y: -105, r: 30, s: 0.84, size: 62 },
  { x: 105, y: -115, r: -48, s: 0.86, size: 64 },
]

export function FriedChickenShowcase({ onJumpToMenu }) {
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
            scrub: 0.65,
          },
        })

        // 1. Yellow bucket rises from below
        tl.fromTo(
          '.chicken-bucket-main',
          { y: 180, scale: 0.82, rotate: -6 },
          { y: 0, scale: 1, rotate: 0, duration: 0.35, ease: 'power3.out' },
          0
        )
        // 2. Bucket energetic shake
        tl.to('.chicken-bucket-main', { rotate: 4, x: 6, duration: 0.06, ease: 'sine.inOut' }, 0.32)
        tl.to('.chicken-bucket-main', { rotate: -4, x: -6, duration: 0.06, ease: 'sine.inOut' }, 0.38)
        tl.to('.chicken-bucket-main', { rotate: 2, x: 3, duration: 0.06, ease: 'sine.inOut' }, 0.44)
        tl.to('.chicken-bucket-main', { rotate: 0, x: 0, duration: 0.06, ease: 'sine.out' }, 0.5)

        // 3. Popcorn chicken pieces burst explosively out of the bucket!
        gsap.utils.toArray('.popcorn-piece').forEach((el, i) => {
          const cfg = POPCORN_BURST[i] || POPCORN_BURST[0]
          tl.fromTo(
            el,
            { x: 0, y: 10, scale: 0.55, opacity: 0.9, rotate: 0 },
            {
              x: cfg.x,
              y: cfg.y,
              scale: cfg.s,
              opacity: 1,
              rotate: cfg.r,
              duration: 0.5,
              ease: 'back.out(1.6)',
            },
            0.22 + i * 0.025
          )
        })

        // 4. Bold title reveals
        tl.fromTo(
          '.chicken-title-part',
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.3, ease: 'power3.out' },
          0.12
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="showcase-chicken"
      ref={sectionRef}
      className="relative overflow-hidden paper-texture py-24 sm:py-32 border-t-3 border-[#171717]"
    >
      {/* Signature background poster stripe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-20 sm:h-28 bg-[#F5C51B] border-b-3 border-[#171717]"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 62%, 0 100%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* LEFT: Typography & Key Chicken Highlights */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="chicken-title-part inline-flex items-center gap-2 border-2 border-[#171717] bg-[#B7191D] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-poster-sm mb-4">
              <Flame className="h-4 w-4 text-[#F5C51B] fill-[#F5C51B]" />
              <span>01 • Crunch Alert</span>
            </div>

            <h2 className="chicken-title-part leading-[0.86] uppercase">
              <span className="block font-display text-[clamp(3.6rem,11vw,6.2rem)] text-[#B7191D]">
                FRIED
              </span>
              <span className="block font-playful font-bold lowercase text-[clamp(3.4rem,10.5vw,5.6rem)] text-[#F5C51B] drop-shadow-[3px_3px_0_#171717] -mt-2">
                chicken
              </span>
            </h2>

            <p className="chicken-title-part mt-5 max-w-md text-base sm:text-lg font-medium text-[#171717]/85">
              Golden flaky crust on the outside, juicy heat inside. Watch the bucket pop as our
              popcorn bites, hot wings &amp; smoky red grilled legs hit the tray.
            </p>

            {/* Quick highlighted prices directly from menu */}
            <div className="chicken-title-part mt-7 border-t-3 border-[#171717] divide-y-2 divide-[#171717]/15">
              <div className="flex items-center justify-between py-3">
                <div>
                  <div className="font-bold text-[#171717]">Crispy Chicken</div>
                  <div className="text-xs font-semibold text-[#171717]/65">1pc / 2pc</div>
                </div>
                <div className="font-display text-2xl text-[#B7191D]">₹45 / ₹79</div>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <div className="font-bold text-[#171717]">Chicken Popcorn</div>
                  <div className="text-xs font-semibold text-[#171717]/65">S (13) / M (19) / L (27)</div>
                </div>
                <div className="font-display text-2xl text-[#B7191D]">₹99 – ₹189</div>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <div className="font-bold text-[#171717]">Korean Fried Chicken Wings</div>
                  <div className="text-xs font-semibold text-[#171717]/65">3pcs / 6pcs</div>
                </div>
                <div className="font-display text-2xl text-[#B7191D]">₹99 / ₹169</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onJumpToMenu('fried-chicken')}
              data-cursor="CHICKEN"
              className="btn-poster mt-7 inline-flex items-center gap-2 border-3 border-[#171717] bg-[#171717] px-7 py-3.5 font-display text-lg uppercase tracking-wider text-[#F5C51B] shadow-poster-red hover:bg-[#B7191D] hover:text-white"
            >
              <span>See All Chicken Items</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          {/* RIGHT: Exploding Chicken Bucket Stage */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative flex items-center justify-center min-h-[430px] sm:min-h-[540px]">
            {/* Bold yellow sunburst backing circle */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 h-[310px] w-[310px] sm:h-[420px] sm:w-[420px] rounded-full bg-[#F5C51B] border-4 border-[#171717] shadow-[10px_10px_0_#B7191D]"
            />

            {/* Explosive burst rays behind bucket */}
            <div
              aria-hidden="true"
              className="absolute top-6 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] opacity-20"
              style={{
                background:
                  'repeating-conic-gradient(from 0deg, #B7191D 0deg 12deg, transparent 12deg 24deg)',
                borderRadius: '50%',
              }}
            />

            {/* Floating chilli accent */}
            <div aria-hidden="true" className="absolute top-10 left-6 sm:left-16 z-20 -rotate-12">
              <ChilliAccent className="w-14 h-14 drop-shadow-md" />
            </div>

            {/* Bursting Popcorn Chicken Pieces */}
            <div className="absolute inset-0 z-40 pointer-events-none flex items-center justify-center">
              {POPCORN_BURST.map((p, idx) => (
                <img
                  key={idx}
                  src="/images/popcorn-chicken.png"
                  alt=""
                  aria-hidden="true"
                  width={p.size}
                  height={p.size}
                  style={{ width: `${p.size}px`, height: 'auto' }}
                  className="popcorn-piece absolute select-none drop-shadow-[0_10px_14px_rgba(23,23,23,0.34)]"
                />
              ))}
            </div>

            {/* Main Yellow Chicken Bucket */}
            <div className="chicken-bucket-main relative z-30 mt-24 sm:mt-28 w-[260px] sm:w-[350px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]">
              <img
                src="/images/chicken-bucket.png"
                alt="Yellow bucket overflowing with golden crispy fried chicken"
                width="420"
                height="420"
                loading="lazy"
                className="w-full h-auto"
              />
            </div>

            {/* Street poster badge */}
            <div className="absolute bottom-4 left-2 sm:left-8 z-40 border-3 border-[#171717] bg-white px-4 py-2 -rotate-6 shadow-poster-dark">
              <div className="font-display text-2xl sm:text-3xl leading-none text-[#B7191D]">EXTRA</div>
              <div className="font-playful text-sm font-bold uppercase leading-none text-[#171717]">crunchy!</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
