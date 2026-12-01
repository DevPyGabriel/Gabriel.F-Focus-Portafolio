import { ButtonLink } from '@/components/ui/ButtonLink'
import { ChannelCard } from '@/components/ui/ChannelCard'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { channels } from '@/data/channels'
import { profile } from '@/data/profile'
import { useSectionReveal } from '@/hooks/useSectionReveal'

export function Contact() {
  const revealRef = useSectionReveal<HTMLDivElement>()

  return (
    <Section id="contacto" className="bg-black relative z-5">
      <Container className="py-12 xl:py-24">
        <div ref={revealRef}>
          <SectionLabel
            index="(04)"
            label="Contacto"
            className="text-white/70 xl:text-white/50"
          />

          <div className="mt-7 flex flex-col gap-5 xl:mt-14 xl:flex-row xl:gap-[6%]">
            <SectionHeading className="xl:w-[65%]">
              <span className='mr-auto block w-full sm:max-w-[90%] md:max-w-[70%] xl:max-w-full'>
                Tu próximo proyecto empieza con{' '}
                <span className="text-focus">una conversación.</span>
              </span>
            </SectionHeading>

            <div className="flex flex-col gap-5 xl:w-[29%] xl:shrink-0">
              <p
                data-reveal="up"
                className="text-[16px] leading-[1.5] text-neutral-200 xl:text-[24px] xl:leading-[1.4] font-light"
              >
                ¿Tienes una idea o quieres mejorar tu web? Cuéntame qué necesitas y
                demos el primer paso.
              </p>
              <div data-reveal="up">
                <ButtonLink
                  translateOnHover
                  href={`mailto:${profile.email}`}
                  variant="accent"
                  className="w-full xl:w-auto font-medium"
                >
                  Hablemos de tu proyecto
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 xl:mt-14 xl:grid-cols-2">
            {channels.map((channel) => (
              <ChannelCard key={channel.id} {...channel} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
