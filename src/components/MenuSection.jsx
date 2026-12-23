import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Flame, Leaf, Sparkles, Star } from 'lucide-react'
import { MENU_CATEGORIES } from '../data/menuData'
import { SITE_CONFIG } from '../config/siteConfig'
import { VegMarker } from './BrandMark'

const FILTERS = [
  { id: 'all', label: 'All Items' },
  { id: 'veg', label: 'Veg Only', icon: Leaf },
  { id: 'popular', label: 'Popular', icon: Star },
  { id: 'spicy', label: 'Spicy', icon: Flame },
]

export function MenuSection({ activeCategoryId, onSelectCategory }) {
  const [filter, setFilter] = useState('all')

  const activeCategory = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategoryId) || MENU_CATEGORIES[0],
    [activeCategoryId]
  )

  const filteredItems = useMemo(() => {
    return activeCategory.items.filter((item) => {
      if (filter === 'veg') return item.isVeg
      if (filter === 'popular') return item.popular
      if (filter === 'spicy') return item.spicy
      return true
    })
  }, [activeCategory, filter])

  return (
    <section
      id="menu"
      className="relative paper-white border-t-4 border-[#171717] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 border-2 border-[#171717] bg-[#F5C51B] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#171717] shadow-poster-sm mb-3">
              <Sparkles className="h-3.5 w-3.5 text-[#B7191D]" />
              Full Cart Menu • 44 Items
            </span>
            <h2 className="font-display text-[clamp(2.8rem,9vw,5.2rem)] leading-[0.96] uppercase text-[#171717]">
              ORDER YOUR{' '}
              <span className="text-[#B7191D]">FAVOURITES</span>
            </h2>
          </div>

          {/* Dietary / Highlight Filter Chips */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter menu items">
            {FILTERS.map((f) => {
              const Icon = f.icon
              const isActive = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex items-center gap-1.5 border-2 border-[#171717] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider transition-all ${
                    isActive
                      ? f.id === 'veg'
                        ? 'bg-[#1B8A3E] text-white shadow-poster-sm'
                        : 'bg-[#171717] text-[#F5C51B] shadow-poster-sm'
                      : 'bg-[#F5F1E9] text-[#171717] hover:bg-[#F5C51B]'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  <span>{f.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Category Navigation Tabs with Framer Motion layoutId */}
        <div
          className="no-scrollbar flex gap-2.5 overflow-x-auto pb-3 mb-10 border-b-3 border-[#171717]"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isSelected = cat.id === activeCategory.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  onSelectCategory(cat.id)
                }}
                className={`relative shrink-0 px-5 py-3 font-display text-lg uppercase tracking-wider border-3 border-[#171717] transition-colors ${
                  isSelected
                    ? 'text-white'
                    : 'bg-[#F5F1E9] text-[#171717] hover:bg-[#F5C51B]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeMenuTabBg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#B7191D]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span>{cat.shortLabel}</span>
                  <span
                    className={`text-[11px] font-body font-extrabold px-1.5 py-0.5 rounded-none ${
                      isSelected ? 'bg-[#F5C51B] text-[#171717]' : 'bg-[#171717]/10 text-[#171717]'
                    }`}
                  >
                    {cat.items.length}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Active Category Header Banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="leading-none uppercase">
                  <span className={`font-display text-4xl sm:text-5xl text-[#B7191D] ${activeCategory.id === 'sandwich' ? '' : 'mr-2'}`}>
                    {activeCategory.titleTop}
                  </span>
                  <span className="font-playful font-bold lowercase text-4xl sm:text-5xl text-[#F5C51B] drop-shadow-[2px_2px_0_#171717]">
                    {activeCategory.titleBottom}
                  </span>
                </h3>
                <p className="mt-2 max-w-xl text-sm sm:text-base font-medium text-[#171717]/75">
                  {activeCategory.description}
                </p>
              </div>

              {activeCategory.upgradeNote && (
                <div className="shrink-0 border-3 border-[#171717] bg-[#F5C51B] px-5 py-3 shadow-poster-red -rotate-1">
                  <div className="font-playful text-xs font-bold uppercase text-[#171717]">
                    Upgrade Option
                  </div>
                  <div className="font-display text-2xl text-[#B7191D] leading-tight">
                    {activeCategory.upgradeNote}
                  </div>
                </div>
              )}
            </div>

            {/* Menu Items Grid */}
            {filteredItems.length === 0 ? (
              <div className="border-3 border-[#171717] bg-[#F5F1E9] p-10 text-center">
                <p className="font-display text-2xl uppercase text-[#171717]">
                  No items match this filter in {activeCategory.shortLabel}.
                </p>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="btn-poster mt-4 border-2 border-[#171717] bg-[#F5C51B] px-5 py-2 font-display text-base uppercase text-[#171717] shadow-poster-sm"
                >
                  Show All {activeCategory.shortLabel}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {filteredItems.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.25 }}
                    whileHover={{ y: -3 }}
                    className="group relative flex items-stretch gap-4 border-3 border-[#171717] bg-[#F5F1E9] p-4 shadow-[4px_4px_0_#171717] transition-colors hover:bg-white hover:shadow-[6px_6px_0_#B7191D]"
                  >
                    {/* Crisp Food Thumbnail */}
                    <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 flex items-center justify-center border-2 border-[#171717] bg-white overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        width="120"
                        height="120"
                        loading="lazy"
                        className="h-[88%] w-[88%] object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                      />
                    </div>

                    {/* Details + Large Readable Prices */}
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <VegMarker isVeg={item.isVeg} />
                            <h4 className="font-body text-base sm:text-lg font-extrabold leading-tight text-[#171717]">
                              {item.name}
                            </h4>
                          </div>
                        </div>

                        {/* Badges */}
                        {(item.tag || item.spicy) && (
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {item.tag && (
                              <span className="inline-block border border-[#171717] bg-[#F5C51B] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#171717]">
                                {item.tag}
                              </span>
                            )}
                            {item.spicy && (
                              <span className="inline-flex items-center gap-0.5 border border-[#171717] bg-[#B7191D] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                                <Flame className="h-2.5 w-2.5 fill-[#F5C51B] text-[#F5C51B]" />
                                Spicy
                              </span>
                            )}
                          </div>
                        )}

                        <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#171717]/70 line-clamp-2">
                          {item.note}
                        </p>
                      </div>

                      {/* Price Display — Exact Menu Pricing */}
                      <div className="mt-3 pt-2 border-t border-dashed border-[#171717]/20 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        {item.variants ? (
                          item.variants.map((v) => (
                            <span
                              key={v.label}
                              className="inline-flex items-baseline gap-1 bg-white border border-[#171717]/20 px-2 py-0.5"
                            >
                              <span className="text-[11px] font-bold uppercase text-[#171717]/70">
                                {v.label}
                              </span>
                              <span className="font-display text-xl sm:text-2xl text-[#B7191D] leading-none">
                                {SITE_CONFIG.currency}
                                {v.price}
                              </span>
                            </span>
                          ))
                        ) : (
                          <span className="font-display text-3xl text-[#B7191D] leading-none">
                            {SITE_CONFIG.currency}
                            {item.price}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Quick Category Jump Strip below */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#171717]/70">
          <span className="inline-flex items-center gap-1.5 mr-3">
            <VegMarker isVeg={true} /> Vegetarian
          </span>
          <span className="inline-flex items-center gap-1.5 mr-3">
            <VegMarker isVeg={false} /> Non-Vegetarian
          </span>
          <span>• Prices shown match the official cart menu</span>
        </div>
      </div>
    </section>
  )
}
