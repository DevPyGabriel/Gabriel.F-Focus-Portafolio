import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SectionProps = {
  id?: string
  className?: string
  children: ReactNode
}

/** Envoltorio de sección a ancho completo; el padding lo define Container. */
export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn('w-full', className)}>
      {children}
    </section>
  )
}
