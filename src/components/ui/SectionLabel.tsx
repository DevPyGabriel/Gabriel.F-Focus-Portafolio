import { cn } from '@/lib/cn'

type SectionLabelProps = {
  index: string
  label: string
  className?: string
}

export function SectionLabel({ index, label, className }: SectionLabelProps) {
  return (
    <div
      data-reveal="fade"
      className={cn(
        'flex items-start justify-between font-display text-label font-light leading-[1.2] xl:leading-[1.05] tracking-label',
        className,
      )}
    >
      <span>{index}</span>
      <span>{label}</span>
    </div>
  )
}
