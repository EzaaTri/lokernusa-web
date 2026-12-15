import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  MapPin,
  RotateCcw,
  Search,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { jobService } from '@/services/jobService'

function CompanyLogo({ company }) {
  const initials = (company?.name || 'PR')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  if (company?.logo_url) {
    return (
      <img
        src={company.logo_url}
        alt={`Logo ${company.name}`}
        className="size-12 shrink-0 rounded-xl border border-border object-cover bg-white"
        loading="lazy"
      />
    )
  }

  return (
    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary-soft font-display text-sm font-bold text-primary-deep">
      {initials || 'PR'}
    </div>
  )
}

function CompaniesPage() {
  const [companies, setCompanies] = useState([])
  const [industries, setIndustries] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 })
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [industry, setIndustry] = useState('')
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [activeJobsOnly, setActiveJobsOnly] = useState(false)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim())
      setPage(1)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchInput])

  const loadCompanies = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const response = await jobService.getPublicCompanies({
        search: searchQuery,
        industry,
        verified: verifiedOnly ? '1' : '',
        has_active_jobs: activeJobsOnly ? '1' : '',
        page,
        per_page: 12,
      })
      setCompanies(response.data || [])
      setIndustries(response.industries || [])
      setMeta(response.meta || { current_page: 1, last_page: 1, total: 0 })
    } catch {
      setErrorMessage('Gagal memuat daftar perusahaan. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }, [searchQuery, industry, verifiedOnly, activeJobsOnly, page])

  useEffect(() => {
    loadCompanies()
  }, [loadCompanies])

  const hasActiveFilters = Boolean(searchInput.trim() || industry || verifiedOnly || activeJobsOnly)

  const handleReset = () => {
    setSearchInput('')
    setSearchQuery('')
    setIndustry('')
    setVerifiedOnly(false)
    setActiveJobsOnly(false)
    setPage(1)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-2">
        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-deep">
          <Building2 className="size-3.5" />
          <span>Direktori Perusahaan</span>
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Jelajahi Perusahaan di LokerNusa
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-body-ink sm:text-base">
          Kenali profil perusahaan, bidang industri, dan jumlah lowongan aktif yang sedang dibuka.
        </p>
      </div>

      <section className="ui-card-compact mt-7 p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Cari nama perusahaan, industri, atau kota..."
              className="ui-input pl-10"
              aria-label="Cari perusahaan"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={industry}
              onChange={(event) => {
                setIndustry(event.target.value)
                setPage(1)
              }}
              className="ui-input"
              aria-label="Filter industri"
            >
              <option value="">Semua Industri</option>
              {industries.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end md:col-span-3">
            <span className="tabular-figures text-xs font-medium text-muted-foreground">
              {loading ? 'Memuat...' : `${meta.total} perusahaan ditemukan`}
            </span>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-2.5 border-t border-border/70 pt-3.5">
          <button
            type="button"
            onClick={() => {
              setVerifiedOnly((prev) => !prev)
              setPage(1)
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              verifiedOnly
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                : 'border-border bg-white text-body-ink hover:bg-canvas-soft'
            }`}
          >
            <BadgeCheck className="size-3.5" />
            <span>Hanya Terverifikasi</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveJobsOnly((prev) => !prev)
              setPage(1)
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeJobsOnly
                ? 'border-primary/40 bg-primary-soft text-primary-deep'
                : 'border-border bg-white text-body-ink hover:bg-canvas-soft'
            }`}
          >
            <Briefcase className="size-3.5" />
            <span>Sedang Buka Lowongan</span>
          </button>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={handleReset}
              className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
            >
              <RotateCcw className="size-3.5" />
              <span>Reset Filter</span>
            </button>
          ) : null}
        </div>
      </section>

      {errorMessage ? <div className="ui-alert-error mt-6">{errorMessage}</div> : null}

      {loading ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="h-52 animate-pulse rounded-xl border border-border bg-card" />
          ))}
        </div>
      ) : companies.length === 0 ? (
        <div className="ui-card-compact mt-6 px-6 py-14 text-center">
          <Building2 className="mx-auto size-10 text-muted-foreground/60" />
          <h2 className="mt-3 font-display text-lg font-semibold text-foreground">
            Perusahaan tidak ditemukan
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Coba ubah kata kunci pencarian atau hapus sebagian filter aktif.
          </p>
          {hasActiveFilters ? (
            <Button variant="outline" size="sm" onClick={handleReset} className="mt-4">
              Reset Filter
            </Button>
          ) : null}
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {companies.map((company) => (
              <Link
                key={company.id}
                to={`/perusahaan/${company.slug}`}
                className="group ui-card-compact flex flex-col justify-between p-5 transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-stripe-md"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <CompanyLogo company={company} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h2 className="truncate font-display text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                          {company.name}
                        </h2>
                        {company.is_verified ? (
                          <BadgeCheck
                            className="size-4 shrink-0 text-emerald-600"
                            aria-label="Perusahaan terverifikasi"
                          />
                        ) : null}
                      </div>
                      <p className="mt-0.5 truncate text-xs font-medium text-muted-foreground">
                        {company.industry || 'Industri Umum'}
                      </p>
                      {company.location ? (
                        <p className="mt-1 flex items-center gap-1 truncate text-xs text-muted-foreground">
                          <MapPin className="size-3.5 shrink-0" />
                          <span className="truncate">{company.location}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-2 text-xs leading-relaxed text-body-ink">
                    {company.description || 'Profil perusahaan ini belum menambahkan deskripsi singkat.'}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5">
                  <Badge variant={company.active_jobs_count > 0 ? 'indigo' : 'secondary'}>
                    {company.active_jobs_count > 0
                      ? `${company.active_jobs_count} lowongan aktif`
                      : 'Belum ada lowongan'}
                  </Badge>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    <span>Lihat Profil</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {meta.last_page > 1 ? (
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Sebelumnya
              </Button>
              <span className="tabular-figures text-xs font-medium text-muted-foreground">
                Halaman {meta.current_page} dari {meta.last_page}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= meta.last_page}
                onClick={() => setPage((p) => Math.min(meta.last_page, p + 1))}
              >
                Berikutnya
              </Button>
            </div>
          ) : null}
        </>
      )}
    </main>
  )
}

export default CompaniesPage
