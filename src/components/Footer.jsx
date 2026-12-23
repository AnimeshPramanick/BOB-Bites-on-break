import { ArrowUp, MapPin, Phone } from 'lucide-react'
import { BrandMark, InstagramIcon } from './BrandMark'
import { SITE_CONFIG } from '../config/siteConfig'
import { MENU_CATEGORIES } from '../data/menuData'

export function Footer({ onSelectCategory }) {
  const jumpToCategory = (catId) => {
    if (onSelectCategory) onSelectCategory(catId)
    const el = document.getElementById('menu')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="relative bg-[#171717] text-white border-t-4 border-[#B7191D]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center">
                <BrandMark className="h-full w-full" />
              </span>
              <div>
                <div className="font-display text-2xl sm:text-3xl leading-none tracking-wide text-[#F5C51B]">
                  {SITE_CONFIG.brandMark}
                  <span className="font-playful text-xl sm:text-2xl font-bold text-white ml-1.5">
                    Bites On Break
                  </span>
                </div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/60 mt-1">
                  Street Food Cart
                </div>
              </div>
            </div>
            <p className="max-w-sm text-sm text-white/75 leading-relaxed">
              Good food, big cravings. Crispy fried chicken, loaded pizzas, towering burgers,
              tikka wraps, toasted sandwiches, chilled mojitos &amp; classic milkshakes.
            </p>
          </div>

          {/* Menu Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg uppercase tracking-wider text-[#F5C51B] mb-3">
              Menu Categories
            </h3>
            <ul className="space-y-2 text-sm font-semibold text-white/80">
              {MENU_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => jumpToCategory(cat.id)}
                    className="hover:text-[#F5C51B] transition-colors uppercase tracking-wide"
                  >
                    {cat.id === 'sandwich'
                      ? 'SANDWICHES'
                      : cat.id === 'classic-milkshakes'
                      ? 'CLASSIC MILKSHAKES'
                      : `${cat.titleTop} ${cat.titleBottom}`}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Editable Contact Placeholders */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg uppercase tracking-wider text-[#F5C51B] mb-3">
              Cart Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#F5C51B] mt-0.5" />
                <span>{SITE_CONFIG.cartAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F5C51B]" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-[#F5C51B] transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#F5C51B]" />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F5C51B] transition-colors"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="btn-poster mt-6 inline-flex items-center gap-2 border-2 border-[#F5C51B] bg-[#B7191D] px-5 py-2.5 font-display text-sm uppercase tracking-wider text-white hover:bg-[#F5C51B] hover:text-[#171717]"
            >
              <ArrowUp className="h-4 w-4" />
              Back To Top
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-white/55">
          <span>© {new Date().getFullYear()} {SITE_CONFIG.businessName}. All rights reserved.</span>
          <span>All prices shown in Indian Rupees (₹).</span>
        </div>
      </div>
    </footer>
  )
}
