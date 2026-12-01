import type { MouseEvent, ReactNode } from 'react'
import { useLenis } from 'lenis/react'
import { AssetIcon } from '@/components/ui/AssetIcon'
import { Container } from '@/components/ui/Container'
import { channels } from '@/data/channels'
import { navLinks } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useSectionReveal } from '@/hooks/useSectionReveal'
import { navigateToSection } from '@/lib/scroll'

const socialChannels = [...channels].reverse()

function FooterLinkText({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full group-focus-visible:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0"
      >
        {children}
      </span>
    </span>
  )
}

export function Footer() {
  const revealRef = useSectionReveal<HTMLDivElement>()
  const lenis = useLenis()

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    event.stopPropagation()
    navigateToSection(href, lenis)
  }

  return (
    <footer className="bg-black text-white relative z-5">
      <Container className="py-12 xl:py-24">
        <div ref={revealRef}>
          <div className="flex flex-col gap-7 xl:flex-row xl:gap-8">
            <div className="flex flex-col gap-4 xl:w-[56.5%] xl:gap-6">
              <a
                href="#top"
                data-reveal="up"
                onClick={(event) => handleNavigate(event, '#top')}
                className="w-fit font-display text-footer font-semibold leading-none tracking-hero text-focus focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
              >
                {profile.brand}
              </a>
              <p
                data-reveal="up"
                className="text-[16px] leading-[1.45] text-neutral-200 xl:text-[24px]"
              >
                {profile.tagline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5 xl:flex xl:w-[41.5%] xl:gap-[100px]">
              <div>
                <p
                  data-reveal="fade"
                  className="mb-3 text-[12px] leading-[1.3] text-neutral-400 xl:mb-4 xl:text-[16px]"
                >
                  EXPLORA
                </p>
                <nav aria-label="Enlaces del pie de página" className="flex flex-col">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      data-reveal="up"
                      onClick={(event) => handleNavigate(event, link.href)}
                      className="group flex h-11 items-center text-[16px] leading-[1.2] transition-colors hover:text-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus xl:text-[24px]"
                    >
                      <FooterLinkText>
                        {link.label === 'FAQ'
                          ? 'FAQ'
                          : link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                      </FooterLinkText>
                    </a>
                  ))}
                </nav>
              </div>

              <div>
                <p
                  data-reveal="fade"
                  className="mb-3 text-[12px] leading-[1.3] text-neutral-400 xl:mb-4 xl:text-[16px]"
                >
                  ENCUÉNTRAME
                </p>
                <div className="flex flex-col">
                  {socialChannels.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.href}
                      data-reveal="up"
                      className="group flex h-11 items-center gap-3 text-[16px] leading-[1.2] transition-colors hover:text-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus xl:gap-4 xl:text-[22px]"
                    >
                      <AssetIcon src={channel.icon} className="size-6" />
                      <FooterLinkText>{channel.title}</FooterLinkText>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-neutral-600 pt-6 xl:mt-14 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
            <p
              data-reveal="fade"
              className="text-[14px] leading-[1.45] text-neutral-400 xl:text-[18px]"
            >
              © {new Date().getFullYear()} {profile.brand} · Diseño y desarrollo web
            </p>
            <a
              href="#top"
              data-reveal="fade"
              onClick={(event) => handleNavigate(event, '#top')}
              className="group text-left text-[16px] leading-[1.25] text-focus transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus xl:text-right xl:text-[20px]"
            >
              <FooterLinkText>Volver al inicio ↑</FooterLinkText>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
