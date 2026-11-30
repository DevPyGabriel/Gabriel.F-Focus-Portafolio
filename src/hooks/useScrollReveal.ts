import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

type RevealOptions = {
  y?: number
  delay?: number
  start?: string
}

/** Aplica una animación de entrada con ScrollTrigger al elemento referenciado. */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>({
  y = 28,
  delay = 0,
  start = 'top 80%',
}: RevealOptions = {}) {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const element = ref.current
      if (!element) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from(element, {
        autoAlpha: 0,
        y,
        duration: 0.8,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start,
          once: true,
        },
      })
    },
    { scope: ref, dependencies: [y, delay, start] },
  )

  return ref
}
