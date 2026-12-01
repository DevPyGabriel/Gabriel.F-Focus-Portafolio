import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useLenis } from 'lenis/react'
import { X } from 'lucide-react'
import { MenuLink } from '@/components/ui/MenuLink'
import { channels } from '@/data/channels'
import { navLinks } from '@/data/navigation'
import { profile } from '@/data/profile'
import { gsap, useGSAP } from '@/lib/gsap'
import { navigateToSection } from '@/lib/scroll'

const socialChannels = [...channels].reverse()
const menuIconStyle: CSSProperties = {
  WebkitMaskImage: 'url("/assets/menu.svg")',
  maskImage: 'url("/assets/menu.svg")',
  WebkitMaskSize: 'contain',
  maskSize: 'contain',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
  WebkitMaskPosition: 'center',
  maskPosition: 'center',
}

function MaskedChannelIcon({ src }: { src: string }) {
  const maskStyle: CSSProperties = {
    WebkitMaskImage: `url("${src}")`,
    maskImage: `url("${src}")`,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  }

  return (
    <span
      aria-hidden="true"
      className="size-8 bg-current transition-colors duration-300 group-hover:text-focus group-focus-visible:text-focus"
      style={maskStyle}
    />
  )
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const lenis = useLenis()
  const headerRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<ReturnType<typeof gsap.timeline> | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const hasOpenedRef = useRef(false)
  const pendingHrefRef = useRef<string | null>(null)
  const focusableTabIndex = isOpen ? 0 : -1

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from('[data-header-reveal]', {
        autoAlpha: 0,
        y: -14,
        duration: 0.7,
        delay: 0.15,
        ease: 'power3.out',
      })
    },
    { scope: headerRef },
  )

  useGSAP(
    () => {
      const panel = panelRef.current
      if (!panel) return

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      gsap.set(panel, {
        autoAlpha: 0,
        clipPath: 'inset(0% 0% 100% 0%)',
        pointerEvents: 'none',
      })

      const timeline = gsap.timeline({
        paused: true,
        onStart: () => {
          panel.style.pointerEvents = 'auto'
        },
        onReverseComplete: () => {
          panel.style.pointerEvents = 'none'
        },
      })

      timeline
        .to(panel, {
          autoAlpha: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: reduceMotion ? 0 : 0.62,
          ease: 'power4.inOut',
        })
        .from(
          '[data-menu-reveal], [data-menu-item]',
          {
            yPercent: reduceMotion ? 0 : 115,
            autoAlpha: reduceMotion ? 1 : 0,
            duration: reduceMotion ? 0 : 0.6,
            stagger: reduceMotion ? 0 : 0.055,
            ease: 'power3.out',
          },
          reduceMotion ? 0 : '-=0.3',
        )

      timelineRef.current = timeline

      return () => {
        timeline.kill()
        timelineRef.current = null
      }
    },
    { scope: panelRef },
  )

  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    if (isOpen) timeline.play()
    else timeline.reverse()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      lenis?.start()
    }
  }, [isOpen, lenis])

  // El scroll se ejecuta después de que el menú se cierre y Lenis vuelva a
  // arrancar; si se lanzara al hacer clic, `lenis.start()` cancelaría la animación.
  useEffect(() => {
    if (isOpen) return

    const href = pendingHrefRef.current
    if (!href) return

    pendingHrefRef.current = null
    navigateToSection(href, lenis)
  }, [isOpen, lenis])

  useEffect(() => {
    if (!isOpen) {
      if (hasOpenedRef.current) triggerRef.current?.focus({ preventScroll: true })
      return
    }

    hasOpenedRef.current = true
    const frame = requestAnimationFrame(() => {
      closeRef.current?.focus({ preventScroll: true })
    })

    return () => cancelAnimationFrame(frame)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const navigateTo = (href: string) => {
    if (isOpen) {
      pendingHrefRef.current = href
      setIsOpen(false)
      return
    }

    navigateToSection(href, lenis)
  }

  return (
    <>
      <header
        ref={headerRef}
        aria-hidden={isOpen}
        className="fixed left-1/2 top-0 z-50 w-[calc(100%-1rem)] max-w-64 -translate-x-1/2 pt-4"
      >
        <div
          data-header-reveal
          className="flex min-h-12 items-center justify-between px-5 bg-black text-focus rounded-full"
        >
          <a
            href="#top"
            tabIndex={isOpen ? -1 : 0}
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              navigateTo('#top')
            }}
            className="font-display text-xl font-semibold leading-none tracking-label focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            {profile.brand}
          </a>

          <button
            ref={triggerRef}
            type="button"
            aria-label="Abrir menú"
            aria-controls="site-menu"
            aria-expanded={isOpen}
            tabIndex={isOpen ? -1 : 0}
            onClick={() => setIsOpen(true)}
            className="group flex min-h-11 items-center gap-2 text-focus transition-colors duration-300  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <span
              aria-hidden="true"
              className="size-6 shrink-0 bg-current transition-transform duration-300 group-hover:scale-105"
              style={menuIconStyle}
            />
          </button>
        </div>
      </header>

      <div
        ref={panelRef}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        aria-hidden={!isOpen}
        data-lenis-prevent=""
        className="pointer-events-none fixed inset-0 z-60 flex h-[100dvh] w-[100vw] flex-col overflow-y-auto bg-black text-white"
      >
        <div
          data-menu-reveal
          className="focus-container flex items-center justify-between pt-5 sm:pt-6 xl:pt-8"
        >
          <a
            href="#top"
            tabIndex={focusableTabIndex}
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              navigateTo('#top')
            }}
            className="font-display text-[clamp(1.5rem,1.875vw,2.25rem)] font-semibold leading-none tracking-label focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            {profile.brand}
          </a>

          <button
            ref={closeRef}
            type="button"
            aria-label="Cerrar menú"
            tabIndex={focusableTabIndex}
            onClick={() => setIsOpen(false)}
            className="group flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            <X
              aria-hidden="true"
              className="size-6 transition-transform duration-300 group-hover:rotate-90"
              strokeWidth={1.5}
            />
          </button>
        </div>

        <nav aria-label="Navegación principal" className="focus-container flex flex-1 items-center py-8 sm:py-10">
          <ul className="w-full">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-white/10 last:border-b-0 py-3">
                <MenuLink
                  item={link}
                  tabIndex={focusableTabIndex}
                  onNavigate={navigateTo}
                />
              </li>
            ))}
          </ul>
        </nav>

        <div
          data-menu-reveal
          className="focus-container flex flex-col gap-5 pb-7 sm:flex-row sm:items-end sm:justify-between xl:pb-10"
        >
          <span
            aria-hidden="true"
            className="font-display text-[clamp(3.25rem,6vw,6rem)] font-semibold leading-none tracking-hero text-focus"
          >
            {profile.brand}
          </span>

          <div className="flex items-center gap-4">
            {socialChannels.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                aria-label={channel.title}
                tabIndex={focusableTabIndex}
                className="group flex size-12 items-center justify-center text-white transition-colors duration-300 hover:border-focus focus-visible:border-focus focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
              >
                <MaskedChannelIcon src={channel.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
