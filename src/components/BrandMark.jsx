import React from 'react'

export function BrandMark({ className = 'w-11 h-11' }) {
  return (
    <img
      src="/images/bob-logo.png"
      alt="BOB Bites On Break logo"
      width="512"
      height="512"
      className={`${className} rounded-full object-contain select-none`}
    />
  )
}

export function VegMarker({ isVeg, className = '' }) {
  return (
    <span
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center border-2 ${
        isVeg ? 'border-[#1B8A3E]' : 'border-[#B7191D]'
      } bg-white ${className}`}
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? 'bg-[#1B8A3E]' : 'bg-[#B7191D]'
        }`}
      />
    </span>
  )
}

/* Crisp editorial decorative accents (NOT emoji food substitutes) */
export function ChilliAccent({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path
        d="M57 23C59 38 48 61 21 67C16 68 13 63 17 59C29 48 39 39 42 21C43 16 56 17 57 23Z"
        fill="#B7191D"
      />
      <path
        d="M51 22C51 35 42 52 24 61"
        stroke="#F5C51B"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M49 20C50 13 56 10 61 11"
        stroke="#1B8A3E"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function BasilLeafAccent({ className = 'w-10 h-10', fill = '#1B8A3E' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 50C12 24 28 10 54 10C54 36 40 52 12 50Z"
        fill={fill}
      />
      <path
        d="M14 48C26 36 36 26 50 14"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

export function TomatoSliceAccent({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#B7191D" />
      <circle cx="32" cy="32" r="22" fill="#D92B2E" />
      <circle cx="32" cy="32" r="10" fill="#B7191D" />
      <ellipse cx="22" cy="22" rx="4" ry="2.2" transform="rotate(-45 22 22)" fill="#F5C51B" />
      <ellipse cx="42" cy="22" rx="4" ry="2.2" transform="rotate(45 42 22)" fill="#F5C51B" />
      <ellipse cx="22" cy="42" rx="4" ry="2.2" transform="rotate(45 22 42)" fill="#F5C51B" />
      <ellipse cx="42" cy="42" rx="4" ry="2.2" transform="rotate(-45 42 42)" fill="#F5C51B" />
    </svg>
  )
}

export function CheeseWedgeAccent({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 80 64" fill="none" className={className} aria-hidden="true">
      <path d="M8 44L52 10L72 28V48L8 48V44Z" fill="#F5C51B" />
      <path d="M8 44L72 28L72 48L8 48V44Z" fill="#E0AE06" />
      <circle cx="30" cy="41" r="4" fill="#B7191D" opacity="0.16" />
      <circle cx="52" cy="38" r="5.5" fill="#B7191D" opacity="0.16" />
      <circle cx="44" cy="25" r="3" fill="#FFFFFF" opacity="0.55" />
    </svg>
  )
}

export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}
