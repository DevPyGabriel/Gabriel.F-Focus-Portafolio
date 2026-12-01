import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'

type HeadingRevealOptions = {
  start?: string
  duration?: number
  stagger?: number
  delay?: number
  /** Sin ScrollTrigger: útil para el hero, que se anima al cargar. */
  immediate?: boolean
}

/**
 * Divide un heading en líneas con máscara y las revela de abajo hacia arriba.
 * `autoSplit` recalcula las líneas al cambiar el ancho o cargar fuentes.
 */
export function useHeadingReveal<T extends HTMLElement = HTMLHeadingElement>({
  start = 'top 90%',
  duration = 0.95,
  stagger = 0.085,
  delay = 0,
  immediate = false,
}: HeadingRevealOptions = {}) {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const heading = ref.current
      if (!heading) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const split = SplitText.create(heading, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'heading-line',
        autoSplit: true,
        aria: 'auto',
        onSplit: (self) => {
          self.masks.forEach((mask) => {
            ;(mask as HTMLElement).style.overflow = 'hidden'
          })

          return gsap.from(self.lines, {
            yPercent: 100,
            duration,
            stagger,
            delay,
            ease: 'power4.out',
            ...(immediate
              ? {}
              : {
                  scrollTrigger: {
                    trigger: heading,
                    start,
                    once: true,
                  },
                }),
          })
        },
      })

      return () => {
        split.revert()
      }
    },
    { scope: ref, dependencies: [start, duration, stagger, delay, immediate] },
  )

  return ref
}
