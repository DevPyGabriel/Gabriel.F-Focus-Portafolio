import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ContainerProps = {
  children: ReactNode
  className?: string
}

/** Margen lateral y ancho máximo compartidos por todas las secciones. */
export function Container({ children, className }: ContainerProps) {
  return <div className={cn('focus-container', className)}>{children}</div>
}
