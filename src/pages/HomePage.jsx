import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, MapPin, Search } from 'lucide-react'
import JobCard from '@/components/JobCard'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { getDefaultRouteByRole, getRoleLabel, useAuth } from '@/context/AuthContext'
import { jobService } from '@/services/jobService'

function HomePage() {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [latestJobs, setLatestJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)

    jobService
      .getPublicJobs({ sort: 'latest', per_page: 6 })
      .then((jobsData) => {
        if (!active) return
        setLatestJobs(jobsData.data || [])
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const handleQuickSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (keyword.trim()) params.set('search', keyword.trim())
    if (location.trim()) params.set('location', location.trim())
    const queryString = params.toString()
    navigate(queryString ? `/lowongan?${queryString}` : '/lowongan')
  }

  return (
    <main className="flex flex-col">
      <section className="border-b border-border/80 bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex max-w-3xl flex-col gap-4">
            <Badge variant="indigo" className="w-fit px-3 py-1">
              Portal Karier LokerNusa
            </Badge>

            <h1 className="type-display text-foreground">
              {isAuthenticated
                ? `Selamat datang, ${user.name}`
                : 'Temukan lowongan kerja terbaik di seluruh Nusantara'}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-body-ink">
              {isAuthenticated
                ? `Anda masuk sebagai ${getRoleLabel(user.role)}. Jelajahi peluang karier terbaru atau pantau proses lamaran Anda dengan mudah.`
                : 'Jelajahi peluang karier dari perusahaan terpercaya dengan pencarian cepat berdasarkan kategori, lokasi, rentang gaji, dan sistem kerja.'}
            </p>
          </div>

          <form
            onSubmit={handleQuickSearch}
            className="flex flex-col gap-2 rounded-xl border border-border bg-background p-2 shadow-stripe-md md:flex-row md:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="Posisi, keahlian, atau nama perusahaan..."
                aria-label="Kata kunci posisi atau perusahaan"
                className="h-10 w-full rounded-sm bg-transparent pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>

            <div className="hidden h-6 w-px bg-border md:block" />

            <div className="relative md:w-64">
              <MapPin className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Lokasi, misal Jakarta"
                aria-label="Lokasi kerja"
                className="h-10 w-full rounded-sm bg-transparent pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>

            <Button type="submit" className="w-full md:w-auto">
              <span>Cari Lowongan</span>
              <ArrowRight data-icon="inline-end" />
            </Button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-muted-foreground">Filter cepat:</span>
              <Link
                to="/lowongan?work_mode=remote"
                className="rounded-full border border-border bg-background px-3 py-1 font-medium text-body-ink transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary-deep"
              >
                Remote
              </Link>
              <Link
                to="/lowongan?salary_visible_only=1"
                className="rounded-full border border-border bg-background px-3 py-1 font-medium text-body-ink transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary-deep"
              >
                Gaji Transparan
              </Link>
              <Link
                to="/lowongan?sort=highest_salary"
                className="rounded-full border border-border bg-background px-3 py-1 font-medium text-body-ink transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary-deep"
              >
                Gaji Tertinggi
              </Link>
              <Link
                to="/lowongan?posted_within=7d"
                className="rounded-full border border-border bg-background px-3 py-1 font-medium text-body-ink transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary-deep"
              >
                7 Hari Terakhir
              </Link>
            </div>

            {isAuthenticated && user.role !== 'pelamar' ? (
              <Link
                to={getDefaultRouteByRole(user.role)}
                className="inline-flex items-center gap-1 font-semibold text-primary underline-offset-4 hover:text-primary-deep hover:underline"
              >
                <span>Buka Dasbor {getRoleLabel(user.role)}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            ) : !isAuthenticated ? (
              <Link
                to="/daftar"
                className="inline-flex items-center gap-1 font-semibold text-primary underline-offset-4 hover:text-primary-deep hover:underline"
              >
                <span>Pasang lowongan sebagai Perusahaan</span>
                <ArrowRight className="size-3.5" />
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-canvas-soft py-14 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="type-h2 text-foreground">Lowongan Terbaru</h2>
              <p className="text-sm text-muted-foreground">
                Peluang terbaru yang sedang dibuka oleh perusahaan terpercaya.
              </p>
            </div>

            <Link to="/lowongan" className={buttonVariants({ variant: 'default', size: 'sm' })}>
              <span>Eksplorasi Semua</span>
              <ArrowRight data-icon="inline-end" />
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-64 animate-pulse rounded-lg border border-border bg-card"
                />
              ))}
            </div>
          ) : latestJobs.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              Belum ada lowongan aktif yang ditayangkan saat ini.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latestJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default HomePage
