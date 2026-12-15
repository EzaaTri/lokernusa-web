import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-stripe-sm hover:bg-primary-deep active:bg-primary-press',
        dark: 'bg-brand-dark text-primary-foreground shadow-stripe-sm hover:bg-foreground',
        secondary: 'bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground',
        outline:
          'border border-border bg-background text-foreground shadow-stripe-sm hover:border-hairline-input hover:bg-canvas-soft',
        ghost: 'text-body-ink hover:bg-accent/70 hover:text-primary',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        link: 'h-auto rounded-none p-0 text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-9 px-4 py-1.5 text-xs',
        lg: 'h-11 px-6 py-2.5 text-sm',
        icon: 'size-9 rounded-full p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

function Button({ className, variant, size, type = 'button', ...props }) {
  return (
    <button
      data-slot="button"
      type={type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
