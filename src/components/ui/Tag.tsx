import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type TagProps = {
  children: ReactNode
  className?: string
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center border border-dashed border-white/40 p-[5px] font-light text-[14px] leading-[1.2] text-white/40 xl:p-1',
        className,
      )}
    >
      {children}
    </span>
  )
}
