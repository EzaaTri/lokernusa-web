import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Briefcase, CheckCircle2, Search } from 'lucide-react'
import SavedJobItem from '../components/SavedJobItem'
import { savedJobService } from '../services/savedJobService'

function SavedJobsPage() {
  const [items, setItems] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 })
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [removingId, setRemovingId] = useState(null)
  const [flashMessage, setFlashMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const loadSavedJobs = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const data = await savedJobService.getSavedJobs({
        search: search.trim(),
        page,
        per_page: 10,
      })
      setItems(data.data || [])
      setMeta(data.meta || { current_page: 1, last_page: 1, total: 0 })
    } catch {
      setErrorMessage('Gagal memuat daftar lowongan tersimpan.')
    } finally {
      setLoading(false)
    }
  }, [search, page])

  useEffect(() => {
    loadSavedJobs()
  }, [loadSavedJobs])

  const handleRemove = async (savedJobId) => {
    setRemovingId(savedJobId)
    setErrorMessage('')
    setFlashMessage('')
    try {
      const data = await savedJobService.deleteSavedJob(savedJobId)
      setFlashMessage(data.message || 'Lowongan dihapus dari daftar tersimpan.')
      await loadSavedJobs()
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Gagal menghapus lowongan tersimpan.')
    } finally {
      setRemovingId(null)
    }
  }

  return (
    <main className="page-container-narrow">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="page-title">Lowongan Tersimpan</h1>
          <p className="page-subtitle">
            Kumpulan lowongan favorit Anda untuk ditinjau atau dilamar kembali nanti.
          </p>
        </div>

        <Link to="/lowongan" className="ui-btn-primary">
          <Briefcase className="h-4 w-4" />
          Cari Lowongan
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Cari judul, kota, atau nama perusahaan..."
            className="ui-input-icon"
          />
        </div>
        <span className="text-xs text-slate-500">Total: {meta.total} tersimpan</span>
      </div>

      {flashMessage ? (
        <div className="ui-alert-success mt-5">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {flashMessage}
          </span>
          <button type="button" onClick={() => setFlashMessage('')} className="text-xs font-semibold hover:underline">
            Tutup
          </button>
        </div>
      ) : null}

      {errorMessage ? <div className="ui-alert-error mt-5">{errorMessage}</div> : null}

      {loading ? (
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((row) => (
            <div key={row} className="h-32 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="ui-card mt-8 py-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Bookmark className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Belum ada lowongan tersimpan</h2>
          <p className="mt-1 text-sm text-slate-500">
            Tekan ikon simpan pada kartu atau detail lowongan untuk menyimpannya di sini.
          </p>
          <Link to="/lowongan" className="ui-btn-primary mt-5">
            Jelajahi Lowongan
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <SavedJobItem
              key={item.id}
              item={item}
              removing={removingId === item.id}
              onRemove={handleRemove}
            />
          ))}
        </div>
      )}

      {meta.last_page > 1 ? (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            className="ui-btn-secondary py-2"
          >
            Sebelumnya
          </button>
          <span className="text-sm text-slate-600">
            Halaman {meta.current_page} dari {meta.last_page}
          </span>
          <button
            type="button"
            disabled={page >= meta.last_page}
            onClick={() => setPage((prev) => prev + 1)}
            className="ui-btn-secondary py-2"
          >
            Berikutnya
          </button>
        </div>
      ) : null}
    </main>
  )
}

export default SavedJobsPage
