import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, FileText, Send, Upload } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { applicationService } from '../services/applicationService'
import { getApplicationStatusMeta } from '../utils/applicationFormatters'

function JobApplyCard({ slug, myApplication, onApplied }) {
  const { user, isAuthenticated } = useAuth()
  const cvInputRef = useRef(null)

  const [cvFile, setCvFile] = useState(null)
  const [coverLetter, setCoverLetter] = useState('')
  const [portfolioUrl, setPortfolioUrl] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [openingCv, setOpeningCv] = useState(false)

  const handleCvSelect = (event) => {
    setCvFile(event.target.files?.[0] || null)
    setFieldErrors((prev) => ({ ...prev, cv: undefined }))
    setErrorMsg('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!cvFile) {
      setFieldErrors({ cv: ['Silakan pilih file CV berformat PDF terlebih dahulu.'] })
      return
    }

    setSubmitting(true)
    setSuccessMsg('')
    setErrorMsg('')
    setFieldErrors({})

    const formData = new FormData()
    formData.append('cv', cvFile)
    if (coverLetter.trim()) formData.append('cover_letter', coverLetter.trim())
    if (portfolioUrl.trim()) formData.append('portfolio_url', portfolioUrl.trim())

    try {
      const data = await applicationService.applyJob(slug, formData)
      onApplied(data.application)
      setSuccessMsg(data.message || 'Lamaran pekerjaan berhasil dikirim.')
      setCvFile(null)
      setCoverLetter('')
      setPortfolioUrl('')
      if (cvInputRef.current) cvInputRef.current.value = ''
    } catch (err) {
      const resData = err.response?.data
      setFieldErrors(resData?.errors || {})
      setErrorMsg(resData?.message || 'Gagal mengirim lamaran pekerjaan.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleOpenCv = async () => {
    if (!myApplication) return
    setOpeningCv(true)
    setErrorMsg('')
    try {
      await applicationService.openCvPdf(myApplication.id, myApplication.cv_original_name)
    } catch {
      setErrorMsg('Gagal membuka file CV.')
    } finally {
      setOpeningCv(false)
    }
  }

  const statusMeta = myApplication ? getApplicationStatusMeta(myApplication.status) : null

  return (
    <section className="ui-card">
      <h2 className="text-base font-bold text-slate-900">Lamar Posisi Ini</h2>

      {!isAuthenticated ? (
        <div className="mt-3 space-y-2.5">
          <p className="text-sm text-slate-600">
            Masuk sebagai Pelamar untuk mengunggah CV dan melamar posisi ini.
          </p>
          <Link to="/masuk" className="ui-btn-primary w-full">
            <Send className="h-4 w-4" />
            Masuk untuk Melamar
          </Link>
          <Link to="/daftar" className="ui-btn-secondary w-full">
            Daftar Akun Pelamar
          </Link>
        </div>
      ) : user?.role !== 'pelamar' ? (
        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
          Fitur mengirim lamaran hanya tersedia untuk akun dengan peran Pelamar.
        </div>
      ) : myApplication ? (
        <div className="mt-4 space-y-3">
          {successMsg ? (
            <div className="ui-alert-success py-2.5 text-xs">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {successMsg}
              </span>
            </div>
          ) : null}

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-600">Status Lamaran</span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusMeta?.badgeClass}`}>
                {statusMeta?.label}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">CV: {myApplication.cv_original_name}</p>
            {myApplication.company_notes ? (
              <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-blue-900">
                <p className="font-semibold text-blue-700">Catatan Perusahaan</p>
                <p className="mt-1 whitespace-pre-line">{myApplication.company_notes}</p>
              </div>
            ) : null}
          </div>

          {errorMsg ? <p className="text-xs text-rose-600">{errorMsg}</p> : null}

          <div className="flex flex-col gap-2">
            <button type="button" disabled={openingCv} onClick={handleOpenCv} className="ui-btn-secondary w-full text-xs">
              <FileText className="h-4 w-4 text-blue-600" />
              {openingCv ? 'Membuka CV...' : 'Lihat CV Saya'}
            </button>
            <Link to="/lamaran-saya" className="ui-btn-primary w-full text-xs">
              Kelola di Lamaran Saya
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {errorMsg ? <div className="ui-alert-error text-xs">{errorMsg}</div> : null}

          <div>
            <label className="block text-xs font-medium text-slate-700">
              Unggah CV PDF maksimal 5 MB
            </label>
            <input ref={cvInputRef} type="file" accept="application/pdf,.pdf" onChange={handleCvSelect} className="hidden" />
            <button
              type="button"
              onClick={() => cvInputRef.current?.click()}
              className="mt-1.5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-3 text-xs font-medium text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/40"
            >
              <Upload className="h-4 w-4 text-blue-600" />
              <span className="truncate">{cvFile ? cvFile.name : 'Pilih file CV PDF'}</span>
            </button>
            {fieldErrors.cv ? <p className="mt-1 text-xs text-rose-600">{fieldErrors.cv[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="cover_letter" className="block text-xs font-medium text-slate-700">
              Surat Lamaran Singkat
            </label>
            <textarea
              id="cover_letter"
              rows={4}
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Perkenalkan diri Anda dan alasan cocok untuk posisi ini."
              className="ui-input mt-1.5"
            />
          </div>

          <div>
            <label htmlFor="portfolio_url" className="block text-xs font-medium text-slate-700">
              Tautan Portofolio atau GitHub
            </label>
            <input
              id="portfolio_url"
              type="url"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              placeholder="https://github.com/username"
              className="ui-input mt-1.5"
            />
            {fieldErrors.portfolio_url ? (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.portfolio_url[0]}</p>
            ) : null}
          </div>

          <button type="submit" disabled={submitting} className="ui-btn-primary w-full">
            <Send className="h-4 w-4" />
            {submitting ? 'Mengirim Lamaran...' : 'Kirim Lamaran'}
          </button>
        </form>
      )}
    </section>
  )
}

export default JobApplyCard
