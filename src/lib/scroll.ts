import type Lenis from 'lenis'

/** Anclas que representan el inicio de la página. */
const TOP_HASHES = new Set(['', '#', '#top', '#inicio'])

/**
 * Desplaza la página hasta la sección indicada por su ancla (`#seccion`).
 *
 * El inicio se resuelve siempre como la posición 0 del documento: la sección
 * `#top` es `sticky`, así que Lenis calcularía su posición con
 * `getBoundingClientRect()` (0 mientras está fijada) y acabaría sin moverse.
 */
export function navigateToSection(href: string, lenis?: Lenis | null) {
  if (!href.startsWith('#')) return false

  const target = TOP_HASHES.has(href) ? 0 : document.querySelector<HTMLElement>(href)
  if (target === null) return false

  if (lenis) {
    lenis.scrollTo(target, { duration: 1.1, force: true })
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (window.location.hash !== href) window.history.replaceState(null, '', href)

  return true
}
