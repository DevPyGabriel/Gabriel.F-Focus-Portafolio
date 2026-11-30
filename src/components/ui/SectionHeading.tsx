import type { ReactNode } from 'react'
import { useHeadingReveal } from '@/hooks/useHeadingReveal'
import { cn } from '@/lib/cn'

type SectionHeadingProps = {
  children: ReactNode
  align?: 'left' | 'right'
  className?: string
}

export function SectionHeading({
  children,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const headingRef = useHeadingReveal<HTMLHeadingElement>()

  return (
    <h2
      ref={headingRef}
      className={cn(
        'font-display text-section font-normal leading-[1.12] tracking-section xl:leading-[1.05]',
        align === 'right' && 'text-right',
        className,
      )}
    >
      {children}
    </h2>
  )
}
