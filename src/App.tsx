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
