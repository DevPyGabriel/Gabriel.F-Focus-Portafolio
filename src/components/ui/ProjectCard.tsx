import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { Project } from '@/types'

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project, trigger: HTMLButtonElement) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { title, category, year, image, imageFit = 'cover' } = project

  return (
    <button
      type="button"
      aria-label={`Ver detalles de ${title}`}
      aria-haspopup="dialog"
      onClick={(event) => onOpen(project, event.currentTarget)}
      className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white min-[768px]:max-[1280px]:last:col-span-2 min-[768px]:max-[1280px]:last:w-[calc((100%_-_2rem)_/_2)] min-[768px]:max-[1280px]:last:justify-self-center"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
        <div className="size-full transition-opacity group-hover:opacity-70">
          {image ? (
            <img
              src={image}
              alt={`${title} · vista previa del proyecto`}
              className={cn(
                'size-full group-hover:scale-105 transition-transform duration-200',
                imageFit === 'contain' ? 'object-contain' : 'object-cover',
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

        <div aria-hidden="true" className="absolute bottom-0 right-0 p-3">
          <span className="inline-flex items-center gap-2 bg-black px-3 py-2 font-display text-[14px] font-normal leading-none text-white transition-colors duration-200 group-hover:bg-focus group-hover:text-black group-focus-visible:bg-focus group-focus-visible:text-black">
            Ver detalles
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5" />
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 xl:mt-[10px]">
        <span className="border border-dashed border-white/50 p-[5px] font-light text-[14px] leading-[1.2] text-white/75 xl:p-1 xl:text-white/50">
          {title}
        </span>
        <div className="flex items-start gap-[6px] xl:gap-[10px]">
          <span className="border border-dashed border-white/50 p-[5px] font-light text-[14px] leading-[1.2] text-white/75 xl:p-1 xl:text-white/50">
            {category}
          </span>
          <span className="border border-dashed border-white/50 p-[5px] font-light text-[14px] leading-[1.2] text-white/75 xl:p-1 xl:text-white/50">
            {year}
          </span>
        </div>
      </div>
    </button>
  )
}
