import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ButtonVariant =
  | 'solid'
  | 'outline'
  | 'outline-dashed'
  | 'accent'
  | 'outline-light'

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  variant?: ButtonVariant
  underlineOnHover?: boolean
  translateOnHover?: boolean
}

const variants: Record<ButtonVariant, string> = {
  solid: 'bg-black',
  outline: 'border-2 border-black text-black',
  'outline-dashed': 'border-2 border-dashed border-black text-black',
  accent: 'bg-focus text-black font-normal',
  'outline-light': 'border border-neutral-600 text-white',
}

export function ButtonLink({
  children,
  variant = 'solid',
  underlineOnHover = false,
  translateOnHover = false,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...props}
      className={cn(
        'group inline-flex py-2.5 md:py-3.5 lg:py-4 px-6 lg:px-7 items-center justify-center whitespace-nowrap font-display text-[16px] leading-[1.2] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current xl:text-[20px]',
        variants[variant],
        className,
      )}
    >
      {underlineOnHover || translateOnHover ? (
        <span
          className={cn(
            'relative inline-block',
            underlineOnHover &&
              "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:content-[''] after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100",
            translateOnHover && 'overflow-hidden',
          )}
        >
          {translateOnHover ? (
            <>
              <span className="block transition-transform duration-300 group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                {children}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0"
              >
                {children}
              </span>
            </>
          ) : (
            children
          )}
        </span>
      ) : (
        children
      )}
    </a>
  )
}
