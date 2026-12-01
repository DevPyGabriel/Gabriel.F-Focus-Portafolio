import type { FaqItem as FaqItemType } from '@/types'
import { ChevronDown } from 'lucide-react'

type FaqItemProps = FaqItemType & {
  defaultOpen?: boolean
}

export function FaqItem({
  index,
  question,
  answer,
  defaultOpen = false,
}: FaqItemProps) {
  return (
    <details
      open={defaultOpen}
      data-reveal="up"
      className="group flex flex-col border-t border-black/25 py-6 lg:gap-2 xl:gap-6 xl:pb-8 xl:pt-7"
    >
      <summary className="flex w-full cursor-pointer list-none items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black [&::-webkit-details-marker]:hidden xl:gap-6">
        <span className="shrink-0 text-[14px] leading-[1.2]  xl:w-12 xl:text-[20px] xl:leading-[1.4]">
          {index}
        </span>
        <span className="flex max-w-xl items-start justify-end gap-3 text-right">
          <span className="text-faq leading-[1.2] xl:leading-[1.15]">
            {question}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="mt-1 size-5 shrink-0 transition-transform duration-200 group-open:rotate-180 xl:mt-2"
          />
        </span>
      </summary>
      <div className="flex w-full justify-end">
        <p className="mt-4 text-[16px] leading-[1.5] opacity-60 xl:mt-0 xl:flex-1 xl:text-[20px] text-right max-w-3xl">
          {answer}
        </p>
      </div>
    </details>
  )
}
