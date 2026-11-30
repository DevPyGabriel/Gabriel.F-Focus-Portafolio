import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { gsap, useGSAP } from '@/lib/gsap'
import type { Project } from '@/types'

type ProjectModalProps = {
  project: Project | null
  open: boolean
  onClose: () => void
}

export function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const timelineRef = useRef<ReturnType<typeof gsap.timeline> | null>(null)
  const detailsTweenRef = useRef<ReturnType<typeof gsap.to> | null>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      const panel = panelRef.current
      if (!root || !panel) return

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      gsap.set(root, { autoAlpha: 0, pointerEvents: 'none' })
      gsap.set(panel, {
        autoAlpha: reduceMotion ? 1 : 0,
        yPercent: reduceMotion ? 0 : 4,
        scale: reduceMotion ? 1 : 0.98,
      })

      const timeline = gsap.timeline({
        paused: true,
        onStart: () => {
          root.style.pointerEvents = 'auto'
        },
        onReverseComplete: () => {
          root.style.pointerEvents = 'none'
        },
      })

      timeline
        .to(root, {
          autoAlpha: 1,
          duration: reduceMotion ? 0 : 0.25,
          ease: 'power2.out',
        })
        .to(
          panel,
          {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
            duration: reduceMotion ? 0 : 0.55,
            ease: 'power3.out',
          },
          reduceMotion ? 0 : '-=0.12',
        )

      timelineRef.current = timeline

      return () => {
        timeline.kill()
        timelineRef.current = null
      }
    },
    { scope: rootRef },
  )

  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    detailsTweenRef.current?.kill()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const details = rootRef.current?.querySelectorAll<HTMLElement>(
      '[data-project-detail]',
    )

    if (open && details?.length) {
      if (reduceMotion) {
        gsap.set(details, { autoAlpha: 1, y: 0 })
      } else {
        gsap.set(details, { autoAlpha: 0, y: 16 })
        detailsTweenRef.current = gsap.to(details, {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          delay: 0.22,
          ease: 'power3.out',
        })
      }
    }

    if (open) timeline.play()
    else timeline.reverse()

    return () => {
      detailsTweenRef.current?.kill()
    }
  }, [open, project?.id])

  useEffect(() => {
    if (!open) return

    const frame = requestAnimationFrame(() => {
      closeRef.current?.focus({ preventScroll: true })
    })

    return () => cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = rootRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  return createPortal(
    <div
      ref={rootRef}
      aria-hidden={!open}
      data-lenis-prevent=""
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={project ? undefined : 'Detalles del proyecto'}
        aria-labelledby={project ? 'project-modal-title' : undefined}
        onMouseDown={(event) => event.stopPropagation()}
        className="relative max-h-[90dvh] w-full max-w-[1120px] overflow-y-auto border border-white/15 bg-black p-0"
      >
        <div className="sticky top-0 z-30 flex items-center justify-end border-b border-white/10 bg-black/95 px-4 py-3 backdrop-blur-sm sm:px-6 sm:py-4 xl:px-10">
          <button
            ref={closeRef}
            type="button"
            aria-label="Cerrar detalles del proyecto"
            tabIndex={open ? 0 : -1}
            onClick={onClose}
            className="flex size-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-focus hover:text-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-5 pb-5 sm:px-8 sm:pb-8 xl:px-10 xl:pb-10">
          {project && (
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-10">
            <div data-project-detail className="min-w-0">
              <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} · vista previa del proyecto`}
                    className={cn(
                      'size-full',
                      project.imageFit === 'contain'
                        ? 'object-contain'
                        : 'object-cover',
                    )}
                  />
                ) : (
                  <div className="grid size-full place-items-center">
                    <span className="font-display text-[11px] tracking-label text-black/35">
                      PREVIEW · 16:10
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-[12px] text-white/50">
                <span className="border border-white/20 px-2 py-1">{project.category}</span>
                <span className="border border-white/20 px-2 py-1">{project.year}</span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-6">
              <div data-project-detail>
                <p className="font-display text-[12px] tracking-label text-focus">
                  PROYECTO
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.05] tracking-section"
                >
                  {project.title}
                </h3>
              </div>

              <p
                data-project-detail
                className="max-w-[60ch] text-[15px] leading-[1.6] text-neutral-200 xl:text-[18px]"
              >
                {project.description}
              </p>

              <div data-project-detail>
                <p className="mb-3 font-display text-[12px] tracking-label text-white/45">
                  TECH STACK
                </p>
                <ul className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-white/20 px-3 py-1.5 font-display text-[13px] text-white/80"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {project.previewUrl && (
                <a
                  data-project-detail
                  href={project.previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="group mt-auto inline-flex w-fit items-center gap-3 bg-focus px-5 py-3 font-display text-[15px] text-black transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                >
                  Ver página
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
            </div>
          </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
