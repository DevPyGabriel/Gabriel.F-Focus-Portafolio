import { Container } from '@/components/ui/Container'
import { FaqItem } from '@/components/ui/FaqItem'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { faqItems } from '@/data/faq'
import { useSectionReveal } from '@/hooks/useSectionReveal'

export function Faq() {
  const revealRef = useSectionReveal<HTMLDivElement>()

  return (
    <Section id="faq" className="bg-focus text-black relative z-4">
      <Container className="py-12 xl:py-24">
        <div ref={revealRef}>
          <SectionLabel
            index="(03)"
            label="Preguntas frecuentes"
            className="text-black/65 font-normal"
          />

          <div className="mt-7 flex flex-col gap-7 xl:mt-14 xl:flex-row xl:gap-[9.5%]">
            <div className="xl:w-[35%] xl:shrink-0">
              <SectionHeading>Resolvamos tus dudas.</SectionHeading>
              <p
                data-reveal="up"
                className="mt-3 text-[16px] leading-[1.45] opacity-80 xl:mt-6 xl:text-[22px]"
              >
                Desarrollo web y UI/UX freelance,
                <br />
                sin fronteras.
              </p>
            </div>

            <div className="flex flex-col xl:w-[55%]">
              {faqItems.map((item, index) => (
                <FaqItem key={item.id} {...item} defaultOpen={index === 0} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
