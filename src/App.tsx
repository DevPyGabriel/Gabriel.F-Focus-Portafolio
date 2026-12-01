import { useEffect } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { Contact } from '@/components/sections/Contact'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Services } from '@/components/sections/Services'

/** Sincroniza Lenis con ScrollTrigger y el ticker de GSAP. */
function LenisGsapBridge() {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return

    const updateScrollTrigger = () => ScrollTrigger.update()
    lenis.on('scroll', updateScrollTrigger)

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', updateScrollTrigger)
      gsap.ticker.remove(raf)
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [lenis])

  // Respeta los enlaces profundos (#faq, #contacto) cuando la página ya cargó.
  useEffect(() => {
    if (!lenis) return

    const hash = window.location.hash
    if (!hash || hash === '#top') return

    const frame = requestAnimationFrame(() => {
      lenis.scrollTo(hash, { immediate: true, force: true })
    })

    return () => cancelAnimationFrame(frame)
  }, [lenis])

  // Recalcula posiciones cuando cambian las fuentes o terminan de cargar los
  // assets, para que ningún elemento quede oculto por un trigger desfasado.
  useEffect(() => {
    let cancelled = false

    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh()
    }

    document.fonts.ready.then(refresh).catch(() => {})

    if (document.readyState === 'complete') refresh()
    else window.addEventListener('load', refresh, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener('load', refresh)
    }
  }, [])

  return null
}

const lenisOptions = {
  lerp: 0.09,
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1,
  syncTouch: false,
  anchors: true,
  respectReducedMotion: true,
  autoRaf: false,
}

export default function App() {
  return (
    <ReactLenis root options={lenisOptions}>
      <LenisGsapBridge />

      <div className="overflow-x-clip bg-black">
        <Header />
        <main>
          <Hero />
          <Projects />
          <Services />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
    </ReactLenis>
  )
}
