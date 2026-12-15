import { cn } from '@/lib/utils'

function Input({ className, type = 'text', ...props }) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(
        'flex h-11 w-full rounded-sm border border-input bg-background px-4 py-2 text-sm text-foreground transition-colors outline-none placeholder:text-ink-muted focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/15 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60',
        className
      )}
      {...props}
    />
  )
}

export { Input }
