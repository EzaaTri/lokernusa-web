import { useState } from 'react'
import { BarChart3 } from 'lucide-react'

function TrendChart({ title, subtitle, data = [], series = [] }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const safeData = Array.isArray(data) ? data : []
  const maxValue = safeData.reduce((highest, item) => {
    const itemMax = series.reduce((m, s) => Math.max(m, Number(item[s.key] || 0)), 0)
    return Math.max(highest, itemMax)
  }, 0)

  const scaleMax = maxValue > 0 ? Math.max(4, Math.ceil(maxValue / 2) * 2) : 4
  const ticks = [scaleMax, Math.round(scaleMax / 2), 0]

  const totals = series.map((s) => ({
    ...s,
    total: safeData.reduce((sum, item) => sum + Number(item[s.key] || 0), 0),
  }))

  return (
    <section className="ui-card-compact p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/80 pb-4">
        <div>
          <h2 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
            <BarChart3 className="size-4 text-primary" />
            <span>{title}</span>
          </h2>
          {subtitle ? <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p> : null}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {totals.map((item) => (
            <div
              key={item.key}
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-canvas-soft px-3 py-1 text-xs"
            >
              <span className={`size-2 rounded-full ${item.dotClass}`} />
              <span className="text-muted-foreground">{item.label}</span>
              <span className="tabular-figures font-semibold text-foreground">{item.total}</span>
            </div>
          ))}
        </div>
      </div>

      {safeData.length === 0 ? (
        <div className="py-12 text-center text-sm text-muted-foreground">
          Data tren belum tersedia.
        </div>
      ) : (
        <div className="mt-6">
          <div
            className="relative flex gap-3"
            role="img"
            aria-label={`Grafik ${title} selama ${safeData.length} bulan terakhir`}
          >
            <div className="flex h-44 flex-col justify-between pb-6 text-right text-[11px] font-medium text-muted-foreground tabular-figures">
              {ticks.map((tick) => (
                <span key={tick} className="w-6 leading-none">
                  {tick}
                </span>
              ))}
            </div>

            <div className="relative flex-1">
              <div className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">
                {ticks.map((tick) => (
                  <div key={tick} className="border-t border-dashed border-border/80" />
                ))}
              </div>

              <div className="relative grid h-44 grid-cols-6 gap-2 sm:gap-4">
                {safeData.map((point, index) => {
                  const isHovered = hoveredIndex === index
                  return (
                    <div
                      key={point.month || point.label}
                      className="group relative flex flex-col items-center justify-end"
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      {isHovered ? (
                        <div className="pointer-events-none absolute -top-2 z-10 -translate-y-full rounded-lg border border-border bg-foreground px-2.5 py-1.5 text-[11px] text-background shadow-stripe-md whitespace-nowrap">
                          <p className="font-semibold">{point.label}</p>
                          <div className="mt-1 space-y-0.5">
                            {series.map((s) => (
                              <p key={s.key} className="flex items-center justify-between gap-3 tabular-figures">
                                <span className="opacity-80">{s.label}</span>
                                <span className="font-semibold">{point[s.key] || 0}</span>
                              </p>
                            ))}
                          </div>
                        </div>
                      ) : null}

                      <div className="flex h-38 w-full items-end justify-center gap-1 sm:gap-1.5">
                        {series.map((s) => {
                          const value = Number(point[s.key] || 0)
                          const heightPct = value > 0 ? Math.max(6, Math.round((value / scaleMax) * 100)) : 2
                          return (
                            <div
                              key={s.key}
                              className={`w-2.5 rounded-t-sm transition-all duration-200 sm:w-4 ${
                                value > 0 ? s.barClass : 'bg-border/70'
                              } ${isHovered && value > 0 ? 'opacity-100 brightness-95' : 'opacity-90'}`}
                              style={{ height: `${heightPct}%` }}
                              title={`${point.label} · ${s.label}: ${value}`}
                            />
                          )
                        })}
                      </div>

                      <span className="mt-2 truncate text-[11px] font-medium text-muted-foreground">
                        {point.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {maxValue === 0 ? (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Belum ada data baru dalam 6 bulan terakhir. Grafik akan terisi otomatis saat aktivitas bertambah.
            </p>
          ) : null}
        </div>
      )}
    </section>
  )
}

export default TrendChart
