import { useId } from 'react'
import { cn } from '@/lib/utils'

function BrandLogo({
  iconClassName = 'size-8',
  textClassName = 'text-xl',
  subtitle = '',
  showWordmark = true,
  className = '',
}) {
  const uid = useId().replace(/:/g, '')
  const leftGradId = `ln-left-${uid}`
  const rightGradId = `ln-right-${uid}`

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'flex shrink-0 items-center justify-center rounded-lg border border-border/80 bg-white p-1 shadow-stripe-sm',
          iconClassName
        )}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="size-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={leftGradId} x1="8" y1="48" x2="40" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#533afd" />
              <stop offset="100%" stopColor="#6852ff" />
            </linearGradient>
            <linearGradient id={rightGradId} x1="25" y1="46" x2="57" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4434d4" />
              <stop offset="100%" stopColor="#533afd" />
            </linearGradient>
          </defs>
          <circle cx="27.5" cy="16" r="5" fill="#0d253d" />
          <path
            d="M8 47.5L17.5 32C21.5 25.5 30 24 35.5 29L40 33.5L34 39.5L30 35.5C28 33.5 25.5 34 24 36.5L17.5 47.5H8Z"
            fill={`url(#${leftGradId})`}
          />
          <path
            d="M24.5 45.5L30.5 39.5L34 43C36 45 39 44.5 41 41.5L47.5 27.5H57L47.5 45.5C43.5 52.5 34.5 54 29 49L24.5 45.5Z"
            fill={`url(#${rightGradId})`}
          />
        </svg>
      </span>

      {showWordmark ? (
        <span className="flex flex-col leading-tight">
          <span
            className={cn(
              'font-display font-bold tracking-tight text-foreground',
              textClassName
            )}
          >
            Loker<span className="text-primary">Nusa</span>
          </span>
          {subtitle ? (
            <span className="text-[11px] font-medium text-muted-foreground">{subtitle}</span>
          ) : null}
        </span>
      ) : null}
    </span>
  )
}

export default BrandLogo
