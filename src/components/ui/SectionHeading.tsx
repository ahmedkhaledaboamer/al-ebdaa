// clsx, not cn(): no conflicting classes here, and it keeps tailwind-merge out of the browser.
import { clsx as cn } from 'clsx'

export function SectionHeading({
  title,
  intro,
  as = 'h2',
  tone = 'light',
  align = 'start',
  className,
  id,
}: {
  title: string
  intro?: string
  as?: 'h1' | 'h2'
  tone?: 'light' | 'dark'
  align?: 'start' | 'center'
  className?: string
  id?: string
}) {
  const H = as
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl', className)}>
      <H
        id={id}
        className={cn(
          'text-balance font-bold leading-[1.25] tracking-tight',
          as === 'h1' ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl lg:text-[2.75rem]',
          tone === 'dark' ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </H>
      {intro && (
        <p className={cn('mt-4 text-lg leading-relaxed', tone === 'dark' ? 'text-white/70' : 'text-muted')}>{intro}</p>
      )}
    </div>
  )
}
