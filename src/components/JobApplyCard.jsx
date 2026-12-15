import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, FileText, Send } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { applicationService } from '../services/applicationService'
import { getApplicationStatusMeta } from '../utils/applicationFormatters'
import InterviewScheduleBox from './applications/InterviewScheduleBox'

function JobApplyCard({ slug, myApplication, appliedSuccess = '' }) {
  const { user, isAuthenticated } = useAuth()
  const [openingCv, setOpeningCv] = useState(false)
  const [cvError, setCvError] = useState('')

  const handleOpenCv = async () => {
    if (!myApplication) return
    setOpeningCv(true)
    setCvError('')
    try {
      await applicationService.openCvPdf(myApplication.id, myApplication.cv_original_name)
    } catch {
      setCvError('Gagal membuka file CV.')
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
          {appliedSuccess ? (
            <div className="ui-alert-success py-2.5 text-xs">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {appliedSuccess}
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
            <InterviewScheduleBox application={myApplication} compact />
            {myApplication.company_notes ? (
              <div className="mt-3 rounded-lg border border-primary/20 bg-primary-soft/60 p-3 text-xs text-foreground">
                <p className="font-semibold text-primary-deep">Catatan Perusahaan</p>
                <p className="mt-1 whitespace-pre-line text-body-ink">{myApplication.company_notes}</p>
              </div>
            ) : null}
          </div>

          {cvError ? <p className="text-xs text-rose-600">{cvError}</p> : null}

          <div className="flex flex-col gap-2">
            <button type="button" disabled={openingCv} onClick={handleOpenCv} className="ui-btn-secondary w-full text-xs">
              <FileText className="size-4 text-primary" />
              {openingCv ? 'Membuka CV...' : 'Lihat CV Saya'}
            </button>
            <Link to="/lamaran-saya" className="ui-btn-primary w-full text-xs">
              Kelola di Lamaran Saya
            </Link>
          </div>
        </div>
      ) : user?.profile_status?.is_complete === false ? (
        <div className="mt-3 flex flex-col gap-3">
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-900">
            <p className="font-semibold text-amber-950">Lengkapi Profil Terlebih Dahulu</p>
            <p className="mt-1 leading-relaxed">
              Anda perlu melengkapi data berikut sebelum melamar pekerjaan:
            </p>
            <ul className="mt-1.5 list-disc pl-4">
              {(user.profile_status?.missing_fields || []).map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </div>
          <Link
            to="/lengkapi-profil"
            state={{ returnTo: `/lowongan/${slug}/lamar` }}
            className="ui-btn-primary w-full text-xs"
          >
            Lengkapi Profil Sekarang
            <ArrowRight className="size-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-3 space-y-4">
          <p className="text-sm text-slate-600">
            Siapkan CV berformat PDF serta hingga 3 tautan GitHub atau portofolio untuk melamar posisi ini.
          </p>
          <Link to={`/lowongan/${slug}/lamar`} className="ui-btn-primary w-full">
            <Send className="h-4 w-4" />
            Lamar Pekerjaan Sekarang
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </section>
  )
}

export default JobApplyCard
