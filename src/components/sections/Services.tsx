import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ServiceRow } from '@/components/ui/ServiceRow'
import { services } from '@/data/services'
import { useSectionReveal } from '@/hooks/useSectionReveal'

export function Services() {
  const revealRef = useSectionReveal<HTMLDivElement>()

  return (
    <Section id="servicios" className="bg-black relative z-3">
      <Container className="py-12 xl:py-24">
        <div ref={revealRef}>
          <SectionLabel
            index="(02)"
            label="Servicios"
            className="text-white/70 xl:text-white/50"
          />

          <SectionHeading className="mt-7 xl:mt-14">
            <span className="mr-auto block w-full sm:max-w-[75%] md:max-w-[60%] xl:max-w-[55%]">
              Brindar un buen servicio es{' '}
              <span className="text-focus">nuestra prioridad</span>
            </span>
          </SectionHeading>

          <div className="mt-7 flex flex-col xl:mt-14">
            {services.map((service) => (
              <ServiceRow key={service.id} {...service} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
