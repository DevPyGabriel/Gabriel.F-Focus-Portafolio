import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

/**
 * Variantes de entrada disponibles mediante `data-reveal`:
 * - `fade`: solo opacidad, para etiquetas y textos de apoyo.
 * - `up`: desplazamiento corto hacia arriba + opacidad (por defecto).
 * - `scale`: entrada de tarjetas con un leve acercamiento.
 */
const REVEAL_PRESETS = {
  fade: {
    from: { autoAlpha: 0 },
    to: { autoAlpha: 1, duration: 0.6, ease: 'power2.out' },
    stagger: 0.06,
  },
  up: {
    from: { autoAlpha: 0, y: 26 },
    to: { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' },
    stagger: 0.075,
  },
  scale: {
    from: { autoAlpha: 0, y: 30, scale: 0.975 },
    to: { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' },
    stagger: 0.09,
  },
} satisfies Record<
  string,
  { from: gsap.TweenVars; to: gsap.TweenVars; stagger: number }
>

type RevealVariant = keyof typeof REVEAL_PRESETS

function resolveVariant(value: string | undefined): RevealVariant {
  return value === 'fade' || value === 'scale' ? value : 'up'
}

/**
 * Revela con ScrollTrigger cada elemento marcado con `data-reveal` dentro del
 * contenedor. Los elementos que entran juntos se agrupan y escalonan, así la
 * sección aparece como una secuencia y no como un bloque.
 *
 * Solo se animan `opacity` y `transform`, por lo que nunca hay saltos de
 * layout. Si el usuario prefiere movimiento reducido, todo queda visible.
 */
export function useSectionReveal<T extends HTMLElement = HTMLDivElement>() {
  const scope = useRef<T>(null)

  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // Ignora elementos ocultos por los breakpoints de Tailwind.
      const targets = gsap.utils
        .toArray<HTMLElement>('[data-reveal]', root)
        .filter((element) => element.getClientRects().length > 0)

      if (!targets.length) return

      const groups: Partial<Record<RevealVariant, HTMLElement[]>> = {}

      targets.forEach((element) => {
        const variant = resolveVariant(element.dataset.reveal)
        gsap.set(element, REVEAL_PRESETS[variant].from)
        const group = (groups[variant] ??= [])
        group.push(element)
      })

      const triggers = Object.entries(groups).flatMap(([key, elements]) => {
        const preset = REVEAL_PRESETS[key as RevealVariant]

        const reveal = (batch: Element[]) => {
          gsap.to(batch, {
            ...preset.to,
            stagger: preset.stagger,
          })
        }

        return ScrollTrigger.batch(elements as HTMLElement[], {
          start: 'top 88%',
          interval: 0.1,
          batchMax: 5,
          onEnter: reveal,
          // Si el usuario salta a una sección y vuelve hacia arriba, los
          // bloques omitidos también deben aparecer.
          onEnterBack: reveal,
        })
      })

      return () => {
        triggers.forEach((trigger) => trigger.kill())
        gsap.killTweensOf(targets)
      }
    },
    { scope },
  )

  return scope
}
