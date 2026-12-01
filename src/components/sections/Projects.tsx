import { useEffect, useRef, useState } from 'react'
import { useLenis } from 'lenis/react'
import { Container } from '@/components/ui/Container'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { ProjectModal } from '@/components/ui/ProjectModal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { projects } from '@/data/projects'
import { useSectionReveal } from '@/hooks/useSectionReveal'
import type { Project } from '@/types'

export function Projects() {
  const revealRef = useSectionReveal<HTMLDivElement>()
  const lenis = useLenis()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!isModalOpen) return

    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      lenis?.start()
    }
  }, [isModalOpen, lenis])

  const handleOpen = (project: Project, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleClose = () => {
    setIsModalOpen(false)

    const trigger = lastTriggerRef.current
    if (trigger) {
      requestAnimationFrame(() => trigger.focus({ preventScroll: true }))
    }
  }

  return (
    <Section id="proyectos" className="bg-black z-2 relative">
      <Container className="pb-12 xl:pb-24 pt-16 xl:pt-32">
        <div ref={revealRef}>
          <SectionLabel
            index="(01)"
            label="Proyectos"
            className="text-white/70 xl:text-white/50"
          />

          <SectionHeading align="right" className="mt-7 w-full xl:mt-14">
            <span className="ml-auto block w-full sm:max-w-[85%] md:max-w-[70%] xl:max-w-[70%]">
              Nuestro trabajo busca la{' '}
              <span className="text-focus">mejor solución</span> a tus problemas
            </span>
          </SectionHeading>

          <div className="grid grid-cols-1 gap-8 pt-7 min-[768px]:grid-cols-2 min-[1280px]:grid-cols-3 xl:gap-4 xl:pt-14">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={handleOpen}
              />
            ))}
          </div>
        </div>
      </Container>

      <ProjectModal
        project={selectedProject}
        open={isModalOpen}
        onClose={handleClose}
      />
    </Section>
  )
}
