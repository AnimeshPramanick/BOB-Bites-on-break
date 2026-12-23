import { motion } from 'framer-motion'
import { ArrowUpRight, Flame } from 'lucide-react'
import { CRAVING_OPTIONS } from '../data/menuData'

const MARQUEE_WORDS = [
  'CRISPY CHICKEN',
  'PIZZA FIESTA',
  'BOB BURGERS',
  'TIKKA WRAPS',
  'MOCKTAIL MANIA',
  'CLASSIC MILKSHAKES',
  'TOASTED SANDWICHES',
  'HOT & CRUNCHY',
]

export function CravingIntroSection({ motionPaused, onSelectCategory }) {
  const handleSelect = (item) => {
    if (onSelectCategory) {
      onSelectCategory(item.targetId)
    }
    const target = document.getElementById('menu')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="cravings" className="relative bg-[#171717] text-white overflow-hidden">
      {/* Bold Marquee Ribbon */}
      <div className="border-b-3 border-[#F5C51B] bg-[#171717] py-4 overflow-hidden">
        <div className={`marquee-track ${motionPaused ? '' : 'is-playing'} items-center gap-8`}>
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <span key={`${word}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span
                className={`font-display text-2xl sm:text-3xl tracking-wider uppercase ${
                  idx % 2 === 0 ? 'text-[#F5C51B]' : 'text-white'
                }`}
              >
                {word}
              </span>
              <Flame className="h-5 w-5 text-[#B7191D] fill-[#B7191D]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* WHAT ARE YOU CRAVING TODAY? */}
      <div className="relative paper-white text-[#171717] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block border-2 border-[#171717] bg-[#F5C51B] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#171717] shadow-poster-sm mb-3">
                Pick Your Mood
              </span>
              <h2 className="font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.92] uppercase text-[#171717]">
                WHAT ARE YOU{' '}
                <span className="text-[#B7191D]">CRAVING</span>{' '}
                <span className="font-playful lowercase font-bold text-[#F5C51B] drop-shadow-[2px_2px_0_#171717]">
                  today?
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm sm:text-base font-medium text-[#171717]/75">
              Tap a craving below to jump straight to that category in the live menu.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {CRAVING_OPTIONS.map((opt, idx) => (
              <motion.button
                key={opt.id}
                type="button"
                onClick={() => handleSelect(opt)}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                whileTap={{ scale: 0.96 }}
                data-cursor="MENU"
                className={`group relative flex flex-col justify-between text-left border-3 border-[#171717] p-4 shadow-poster-dark overflow-hidden ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
                style={{ backgroundColor: opt.bg, color: opt.text }}
              >
                <div className="flex items-start justify-between gap-2 relative z-10">
                  <span
                    className={`inline-block border-2 border-[#171717] px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${
                      opt.bg === '#F5C51B' ? 'bg-white text-[#171717]' : 'bg-[#F5C51B] text-[#171717]'
                    }`}
                  >
                    From {opt.priceFrom}
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                <div className="relative my-4 flex items-center justify-center h-32 sm:h-36">
                  <img
                    src={opt.image}
                    alt={opt.label}
                    width="220"
                    height="220"
                    loading="lazy"
                    className="h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3 drop-shadow-[0_10px_14px_rgba(0,0,0,0.28)]"
                  />
                </div>

                <div className="relative z-10">
                  <div className="font-display text-2xl sm:text-[1.6rem] uppercase leading-none">
                    {opt.label}
                  </div>
                  <div className="mt-1 text-xs font-bold opacity-85">{opt.sublabel}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
