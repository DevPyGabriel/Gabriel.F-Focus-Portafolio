import { AssetIcon } from '@/components/ui/AssetIcon'
import type { Channel } from '@/types'

export function ChannelCard({ title, description, action, href }: Channel) {
  return (
    <a
      href={href}
      data-reveal="scale"
      className="flex h-[208px] flex-col justify-between border border-neutral-600 p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus xl:h-[252px] xl:p-8 hover:bg-white/10 transition-colors duration-200 group"
    >
      <h3 className="font-display text-card-title font-normal leading-[1.15] text-white xl:leading-[1.1]">
        {title}
      </h3>
      <div className="flex flex-col gap-4 xl:gap-5">
        <p className="text-[16px] leading-[1.45] text-neutral-200 xl:text-[20px]">
          {description}
        </p>
        <div className="flex items-center justify-between gap-3 text-[16px] leading-[1.2] text-focus xl:text-[20px]">
          <span>{action}</span>
          <span className="flex size-6 shrink-0 justify-center xl:size-auto">
            <span className="relative block size-6 overflow-hidden">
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
        </div>
      </div>
    </a>
  )
}
