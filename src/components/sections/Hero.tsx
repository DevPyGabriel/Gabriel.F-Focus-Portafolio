import { useRef, type ReactNode } from 'react'
import { AssetIcon } from '@/components/ui/AssetIcon'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'
import { gsap, useGSAP } from '@/lib/gsap'

const lineClass =
  'font-display text-hero font-normal tracking-hero text-black leading-[1.1] xl:leading-none'

type HeroLineProps = {
  children: ReactNode
  innerClassName?: string
}

function HeroLine({ children, innerClassName }: HeroLineProps) {
  return (
    <div data-hero-line className="overflow-hidden pb-[0.06em] -mb-[0.06em]">
      <div
        data-hero-reveal
        className={cn('will-change-transform', innerClassName ?? 'block')}
      >
        {children}
      </div>
    </div>
  )
}

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const visibleLines = gsap.utils
        .toArray<HTMLElement>('[data-hero-reveal]')
        .filter((line) => line.getClientRects().length > 0)

      const visibleIcons = visibleLines.flatMap((line) =>
        gsap.utils.toArray<HTMLElement>('.svg-hero', line),
      )

      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from(visibleLines, {
          yPercent: 110,
          duration: 0.9,
          stagger: 0.185,
        })
        .from(
          visibleIcons,
          {
            autoAlpha: 0,
            scale: 0.55,
            rotate: -18,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=1.25',
        )
        .from(
          '[data-hero-actions] > *',
          {
            autoAlpha: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.09,
            ease: 'power3.out',
          },
          '-=0.45',
        )
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" className="w-full bg-focus sticky top-0 z-1">
      <Container className="pb-4 sm:pb-6 lg:pb-8 pt-88 xl:pt-80">
        <h1 className="sr-only">
          Diseñar y darle vida a tu marca no es un capricho, es una necesidad.
        </h1>

        <div aria-hidden="true">
          <div className="flex flex-col 2xl:hidden">
            <HeroLine innerClassName="flex items-center">
              <span className={lineClass}>Diseñar y darle vida</span>
            </HeroLine>
            <HeroLine innerClassName="flex items-center gap-2 sm:gap-3 md:gap-4">
              <AssetIcon src="/assets/moon-mobile.svg" className="svg-hero" />
              <span className={lineClass}>a tu</span>
              <span className={lineClass}>marca</span>
            </HeroLine>
            <HeroLine innerClassName="flex items-center gap-2 sm:gap-3 md:gap-4">
              <span className={lineClass}>no es un</span>
              <AssetIcon src="/assets/abstract-mobile.svg" className="svg-hero" />
              <span className={lineClass}>capricho</span>
            </HeroLine>
            <HeroLine>
              <span className={lineClass}>es una necesidad</span>
            </HeroLine>
          </div>

          <div className="hidden flex-col gap-3 2xl:flex">
            <HeroLine innerClassName="flex items-center gap-6">
              <span className={lineClass}>Diseñar y darle vida</span>
              <AssetIcon src="/assets/moon.svg" className="svg-hero" />
              <span className={lineClass}>a tu</span>
            </HeroLine>
            <HeroLine innerClassName="flex items-center gap-6">
              <span className={lineClass}>marca</span>
              <AssetIcon src="/assets/abstract.svg" className="svg-hero" />
              <span className={lineClass}>no es un capricho</span>
            </HeroLine>
            <HeroLine>
              <span className={lineClass}>es una necesidad</span>
            </HeroLine>
          </div>
        </div>

        <div
          data-hero-actions
          className="mt-4 md:mt-6 lg:mt-6"
        >
          <p className="max-w-lg lg:max-w-2xl text-base leading-[1.45] text-black/80 sm:text-lg xl:text-xl">
            Como freelance, ofrezco diseño UI/UX, desarrollo y rediseño web, con
            mantenimiento post-lanzamiento.
          </p>
          <div className="mt-4 flex w-full flex-wrap gap-2 md:mt-4 md:gap-3">
            <ButtonLink
              translateOnHover
              href={`mailto:${profile.email}`}
              className="w-fit font-light text-focus"
            >
              Contáctame
            </ButtonLink>
            <ButtonLink
              translateOnHover
              href={profile.cv}
              variant="outline-dashed"
              target="_blank"
              rel="noreferrer"
              className="w-fit"
            >
              Descargar CV
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
