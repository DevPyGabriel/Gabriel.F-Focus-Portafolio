import { cn } from '@/lib/cn'

type AssetIconProps = {
  src: string
  className?: string
}

/** SVG exportado desde Figma: conserva el width/height nativo del archivo. */
export function AssetIcon({ src, className }: AssetIconProps) {
  return <img src={src} alt="" aria-hidden="true" className={cn('block shrink-0', className)} />
}
