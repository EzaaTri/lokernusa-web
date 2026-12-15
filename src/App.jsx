import { useCallback, useEffect, useState } from 'react'
import { Briefcase, CheckCircle2, Database, RefreshCw, Server, XCircle } from 'lucide-react'
import api from './services/api'

function App() {
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const checkConnection = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await api.get('/health')
      setHealth(response.data)
    } catch (err) {
      setHealth(null)
      setError(
        err.response?.data?.message ||
          'Gagal terhubung ke API Laravel. Pastikan server Laravel sedang berjalan di http://127.0.0.1:8000.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    checkConnection()
  }, [checkConnection])

  const apiConnected = health?.status === 'ok'
  const dbConnected = Boolean(health?.database?.connected)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Briefcase className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Loker<span className="text-blue-600">Nusa</span>
            </span>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            Tahap 1: Inisialisasi Proyek
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-14">
        <section className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Portal Lowongan Pekerjaan LokerNusa
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Fondasi backend Laravel API dan frontend React dengan Tailwind CSS sudah siap.
            Panel di bawah ini memverifikasi koneksi langsung antara frontend, API Laravel, dan
            database MySQL loker_nusa.
          </p>
        </section>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Status Koneksi Sistem</h2>
              <p className="mt-1 text-sm text-slate-500">
                Alamat API: {import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'}
              </p>
            </div>
            <button
              type="button"
              onClick={checkConnection}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Memeriksa...' : 'Uji Ulang Koneksi'}
            </button>
          </div>

          {error ? (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <p>{error}</p>
            </div>
          ) : null}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Server className="h-4 w-4 text-blue-600" />
                  <span>API Laravel</span>
                </div>
                {loading ? (
                  <span className="text-xs font-medium text-slate-500">Memeriksa...</span>
                ) : apiConnected ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Terhubung
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                    <XCircle className="h-3.5 w-3.5" />
                    Terputus
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Aplikasi: {health?.app || '-'}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Database className="h-4 w-4 text-blue-600" />
                  <span>Database MySQL</span>
                </div>
                {loading ? (
                  <span className="text-xs font-medium text-slate-500">Memeriksa...</span>
                ) : dbConnected ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Terhubung
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                    <XCircle className="h-3.5 w-3.5" />
                    Terputus
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Nama database: {health?.database?.name || '-'}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
