import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Briefcase, FolderKanban, MapPin, Search } from 'lucide-react'
import JobCard from '../components/JobCard'
import { getDefaultRouteByRole, getRoleLabel, useAuth } from '../context/AuthContext'
import { jobService } from '../services/jobService'

function HomePage() {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [categories, setCategories] = useState([])
  const [latestJobs, setLatestJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)

    Promise.all([
      jobService.getCategories(),
      jobService.getPublicJobs({ sort: 'latest', per_page: 6 }),
    ])
      .then(([catData, jobsData]) => {
        if (!active) return
        setCategories(catData.categories || [])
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
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            Portal Karier LokerNusa
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {isAuthenticated
              ? `Selamat datang, ${user.name}`
              : 'Temukan lowongan kerja terbaik di seluruh Nusantara'}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {isAuthenticated
              ? `Anda masuk sebagai ${getRoleLabel(user.role)}. Cari lowongan terbaru atau kelola akun Anda dengan mudah.`
              : 'Jelajahi berbagai peluang karier dari perusahaan terpercaya dengan pencarian cepat berdasarkan kategori, lokasi, tipe kerja, dan sistem kerja.'}
          </p>
        </div>

        <form
          onSubmit={handleQuickSearch}
          className="mt-7 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3 md:grid-cols-12"
        >
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Posisi atau nama perusahaan..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <div className="relative md:col-span-4">
            <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Lokasi kerja, misal Jakarta"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 md:col-span-3"
          >
            Cari Lowongan
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
          {isAuthenticated && user.role !== 'pelamar' ? (
            <Link
              to={getDefaultRouteByRole(user.role)}
              className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:underline"
            >
              Buka Dasbor {getRoleLabel(user.role)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
          {!isAuthenticated ? (
            <Link
              to="/daftar"
              className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:underline"
            >
              Ingin pasang lowongan sebagai Perusahaan? Daftar gratis
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FolderKanban className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">Kategori Populer</h2>
          </div>
          <Link to="/lowongan" className="text-sm font-semibold text-blue-600 hover:underline">
            Lihat semua lowongan
          </Link>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {loading && categories.length === 0
            ? [1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div
                  key={item}
                  className="h-[50px] animate-pulse rounded-2xl border border-slate-200 bg-white px-4 py-3.5"
                />
              ))
            : categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/lowongan?category=${category.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition hover:border-blue-300 hover:bg-blue-50/30"
                >
                  <span className="truncate text-sm font-semibold text-slate-800">{category.name}</span>
                  <span className="ml-2 shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                    {category.active_jobs_count || 0}
                  </span>
                </Link>
              ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">Lowongan Terbaru</h2>
          </div>
          <Link
            to="/lowongan"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline"
          >
            Eksplorasi semua
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-60 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
              />
            ))}
          </div>
        ) : latestJobs.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            Belum ada lowongan aktif yang ditayangkan.
          </div>
        ) : (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default HomePage
