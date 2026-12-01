import { AssetIcon } from '@/components/ui/AssetIcon'
import type { Service } from '@/types'

export function ServiceRow({ index, title, benefit, description, href }: Service) {
  return (
    <div
      data-reveal="up"
      className="flex flex-col gap-4 border-t border-white/20 py-6 xl:flex-row xl:items-start xl:justify-between"
    >
      <p className="text-[14px] leading-[1.2] tracking-label text-white xl:text-[24px] xl:leading-[1.05]">
        {index}
      </p>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-end xl:gap-[clamp(4rem,13.333vw,16rem)]">
        <a
          href={href}
          className="group flex items-start gap-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xl:gap-1 xl:text-right"
        >
          <h3 className="text-service font-normal leading-[1.12] tracking-label text-white xl:leading-[1.05]">
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h3>
          <span className="flex size-8 shrink-0 justify-center xl:size-auto xs:pt-1">
            <span className="relative block size-6 overflow-hidden lg:size-8">
              <AssetIcon
                src="/assets/arrow-up-right.svg"
                className="absolute inset-0 size-full transition-transform duration-300 group-hover:translate-x-full group-hover:-translate-y-full group-focus-visible:translate-x-full group-focus-visible:-translate-y-full"
              />
              <AssetIcon
                src="/assets/arrow-up-right.svg"
                className="absolute inset-0 size-full -translate-x-full translate-y-full transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0"
              />
            </span>
          </span>
        </a>

        <div className="flex flex-col gap-2 text-[16px] xl:w-[420px] xl:shrink-0 xl:text-[18px] xl:text-right">
          <p className="font-normal leading-[1.4] text-white xl:leading-[1.25]">
            {benefit}
          </p>
          <p className="leading-[1.5] text-white/50 font-light">{description}</p>
        </div>
      </div>
    </div>
  )
}
