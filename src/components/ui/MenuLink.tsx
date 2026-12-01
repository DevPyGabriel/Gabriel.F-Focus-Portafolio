import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import type { NavLink } from '@/types'

type MenuLinkProps = {
  item: NavLink
  tabIndex: number
  onNavigate: (href: string) => void
}

type LetterLayersProps = {
  text: string
  hover?: boolean
}

function LetterLayers({ text, hover = false }: LetterLayersProps) {
  return (
    <span
      aria-hidden="true"
      className={hover ? 'absolute inset-0 flex w-full text-focus' : 'flex w-full'}
      {...(hover ? { 'data-letter-hover': '' } : { 'data-letter-base': '' })}
    >
      {Array.from(text).map((letter, index) => (
        <span
          key={`${hover ? 'hover' : 'base'}-${index}`}
          className="inline-block will-change-transform"
        >
          {letter === ' ' ? '\u00a0' : letter}
        </span>
      ))}
    </span>
  )
}

export function MenuLink({ item, tabIndex, onNavigate }: MenuLinkProps) {
  const root = useRef<HTMLAnchorElement>(null)

  const { contextSafe } = useGSAP(
    () => {
      const link = root.current
      if (!link) return

      gsap.set(link.querySelectorAll<HTMLElement>('[data-letter-hover] > span'), {
        yPercent: 100,
      })
      gsap.set(link.querySelectorAll<HTMLElement>('[data-letter-base] > span'), {
        yPercent: 0,
      })
    },
    { scope: root },
  )

  const animateLetters = contextSafe((active: boolean) => {
    const link = root.current
    if (!link) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const tween = {
      duration: reduceMotion ? 0 : 0.42,
      stagger: reduceMotion ? 0 : 0.018,
      ease: 'power2.inOut',
      overwrite: 'auto' as const,
    }

    gsap.to(link.querySelectorAll('[data-letter-base] > span'), {
      ...tween,
      yPercent: active ? -100 : 0,
    })
    gsap.to(link.querySelectorAll('[data-letter-hover] > span'), {
      ...tween,
      yPercent: active ? 0 : 100,
    })
  })

  return (
    <a
      ref={root}
      data-menu-item
      href={item.href}
      aria-label={item.label}
      tabIndex={tabIndex}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        onNavigate(item.href)
      }}
      onMouseEnter={() => animateLetters(true)}
      onMouseLeave={() => animateLetters(false)}
      onFocus={() => animateLetters(true)}
      onBlur={() => animateLetters(false)}
      className="group block w-full py-1 font-display text-[clamp(3rem,6vw,5.5rem)] font-medium uppercase leading-[0.95] tracking-[-0.04em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:py-2"
    >
      <span className="relative block overflow-hidden pb-[0.06em]">
        <LetterLayers text={item.label} />
        <LetterLayers text={item.label} hover />
      </span>
    </a>
  )
}
