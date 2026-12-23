import { useEffect, useRef, useState } from 'react'

export function CustomCursor({ enabled = true }) {
  const cursorRef = useRef(null)
  const [label, setLabel] = useState('')
  const [variant, setVariant] = useState('default') // default | action | food
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || reduced) return

    document.documentElement.classList.add('has-custom-cursor')

    let mouseX = -100
    let mouseY = -100
    let curX = -100
    let curY = -100
    let rafId = null

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)

      const interactive = e.target.closest?.('[data-cursor], a, button')
      if (interactive) {
        const customText = interactive.getAttribute('data-cursor')
        if (customText) {
          setLabel(customText)
          setVariant('food')
        } else {
          setLabel('')
          setVariant('action')
        }
      } else {
        setLabel('')
        setVariant('default')
      }
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      curX += (mouseX - curX) * 0.22
      curY += (mouseY - curY) * 0.22
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[90] pointer-events-none hidden md:flex items-center justify-center rounded-full font-display uppercase tracking-wider transition-[width,height,background-color,opacity,border-color] duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${
        variant === 'food'
          ? 'h-16 w-16 bg-[#F5C51B] text-[#171717] border-2 border-[#171717] text-[11px] shadow-poster-sm'
          : variant === 'action'
          ? 'h-10 w-10 bg-[#B7191D]/90 border-2 border-[#171717]'
          : 'h-4 w-4 bg-[#B7191D] border border-white'
      }`}
    >
      {label}
    </div>
  )
}
