import { useState } from 'react'
import { Clock, ExternalLink, MapPin, Phone, Store } from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import { BrandMark, InstagramIcon } from './BrandMark'

export function LocationSection() {
  const [notice, setNotice] = useState('')

  const handleFindCart = (e) => {
    if (!SITE_CONFIG.hasValidMapsUrl) {
      e.preventDefault()
      setNotice(
        'Update googleMapsUrl & set hasValidMapsUrl: true inside src/config/siteConfig.js to connect your live Google Maps pin.'
      )
    }
  }

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-[#F5C51B] border-t-4 border-[#171717] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* LEFT: Editorial Cart Details (Strictly Editable Placeholders) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 border-2 border-[#171717] bg-[#B7191D] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-white shadow-poster-sm mb-4">
                <MapPin className="h-3.5 w-3.5 text-[#F5C51B]" />
                Visit Our Cart
              </span>

              <h2 className="font-display text-[clamp(2.8rem,9vw,5rem)] leading-[0.88] uppercase text-[#171717]">
                FIND THE{' '}
                <span className="text-[#B7191D]">FLAME.</span>
                <br />
                GET IT <span className="font-playful lowercase font-bold text-white drop-shadow-[3px_3px_0_#171717]">hot.</span>
              </h2>

              <p className="mt-4 max-w-xl text-base font-bold text-[#171717]/80">
                Swing by <strong>{SITE_CONFIG.businessName}</strong> in Sovabazar, Kolkata — or tap
                below for live Google Maps directions straight to the cart.
              </p>
            </div>

            {/* Editable Details Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border-3 border-[#171717] bg-white p-5 shadow-poster-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B7191D] mb-2">
                  <Store className="h-4 w-4" />
                  Business Name
                </div>
                <p className="font-bold text-[#171717]">{SITE_CONFIG.businessName}</p>
              </div>

              <div className="border-3 border-[#171717] bg-white p-5 shadow-poster-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B7191D] mb-2">
                  <Clock className="h-4 w-4" />
                  Opening Hours
                </div>
                <p className="font-bold text-[#171717]">{SITE_CONFIG.operatingHours}</p>
              </div>

              <div className="border-3 border-[#171717] bg-white p-5 shadow-poster-sm sm:col-span-2">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B7191D] mb-2">
                  <MapPin className="h-4 w-4" />
                  Cart Address
                </div>
                <p className="font-bold text-[#171717]">{SITE_CONFIG.cartAddress}</p>
              </div>

              <div className="border-3 border-[#171717] bg-white p-5 shadow-poster-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B7191D] mb-2">
                  <Phone className="h-4 w-4" />
                  Contact Number
                </div>
                {SITE_CONFIG.hasValidPhone ? (
                  <a href={SITE_CONFIG.phoneHref} className="font-bold text-[#171717] hover:text-[#B7191D]">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                ) : (
                  <p className="font-bold text-[#171717]">{SITE_CONFIG.phoneDisplay}</p>
                )}
              </div>

              <div className="border-3 border-[#171717] bg-white p-5 shadow-poster-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B7191D] mb-2">
                  <InstagramIcon className="h-4 w-4" />
                  Instagram Profile
                </div>
                {SITE_CONFIG.hasValidInstagram ? (
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#171717] hover:text-[#B7191D]"
                  >
                    {SITE_CONFIG.instagramHandle}
                  </a>
                ) : (
                  <p className="font-bold text-[#171717]">{SITE_CONFIG.instagramHandle}</p>
                )}
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target={SITE_CONFIG.hasValidMapsUrl ? '_blank' : undefined}
                rel={SITE_CONFIG.hasValidMapsUrl ? 'noreferrer' : undefined}
                onClick={handleFindCart}
                data-cursor="MAP"
                className="btn-poster inline-flex items-center justify-center gap-2.5 border-3 border-[#171717] bg-[#B7191D] px-8 py-4 font-display text-xl uppercase tracking-wider text-white shadow-poster-dark hover:bg-[#171717] hover:text-[#F5C51B]"
              >
                <MapPin className="h-5 w-5" />
                <span>Find Our Cart</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              {notice && (
                <p className="text-xs font-bold text-[#171717] bg-white/90 border-2 border-[#171717] px-3 py-2 max-w-sm">
                  {notice}
                </p>
              )}
            </div>
          </div>

          {/* RIGHT: Live Embedded Google Maps Poster Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[380px] border-4 border-[#171717] bg-[#171717] flex flex-col shadow-[10px_10px_0_#B7191D] overflow-hidden">
              {/* Branded top header bar */}
              <div className="flex items-center justify-between gap-3 border-b-3 border-[#171717] bg-[#B7191D] px-4 py-3 text-white">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                    <BrandMark className="w-full h-full" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-base leading-none uppercase tracking-wider truncate">
                      {SITE_CONFIG.businessName}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#F5C51B]">
                      Live Cart Location
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 shrink-0 border-2 border-[#171717] bg-[#F5C51B] px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#171717]">
                  <span className="h-2 w-2 rounded-full bg-[#1B8A3E]" aria-hidden="true" />
                  Pinned
                </span>
              </div>

              {/* Interactive Google Maps Embed */}
              <div className="relative flex-1 min-h-[320px] bg-[#F5F1E9]">
                <iframe
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  title={`${SITE_CONFIG.businessName} on Google Maps`}
                  className="w-full h-full min-h-[320px] border-0 block"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
