import { ChevronDown } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** A titled panel that stays folded until the reader asks for it. */
export function Disclosure({ title, hint, icon, className, children, ...props }: { title: ReactNode; hint?: ReactNode; icon?: ReactNode } & Omit<ComponentProps<'details'>, 'title'>) {
  return (
    <details className={cn('group rounded-2xl border border-line bg-surface', className)} {...props}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-2xl px-5 py-3 hover:bg-surface-raised [&::-webkit-details-marker]:hidden">
        {icon}
        <span className="min-w-0 flex-1">
          <span className="block font-medium text-ink">{title}</span>
          {hint && <span className="block text-sm text-ink-muted">{hint}</span>}
        </span>
        <ChevronDown className="size-4 shrink-0 text-ink-subtle transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="px-5 pt-2 pb-5">{children}</div>
    </details>
  )
}
