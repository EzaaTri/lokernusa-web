import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, FileText, Globe, MapPin, Plus, Send, Trash2, Upload, Wallet } from 'lucide-react'
import { useJobApplyForm } from '../hooks/useJobApplyForm'
import {
  formatSalaryRange,
  getCompanyInitials,
  getEmploymentTypeLabel,
  getWorkModeLabel,
} from '../utils/jobFormatters'

function JobApplyPage() {
  const state = useJobApplyForm()
  const { job, myApplication } = state

  if (state.loadingJob) {
    return (
      <main className="page-container-form">
        <div className="h-80 animate-pulse rounded-3xl border border-slate-200 bg-white" />
      </main>
    )
  }

  if (state.loadError || !job) {
    return (
      <main className="page-container-form text-center">
        <div className="ui-card">
          <h1 className="text-xl font-bold text-slate-900">Lowongan Tidak Tersedia</h1>
          <p className="mt-2 text-sm text-slate-600">{state.loadError}</p>
          <Link to="/lowongan" className="ui-btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar Lowongan
          </Link>
        </div>
      </main>
    )
  }

  const company = job.company

  return (
    <main className="page-container-form">
      <Link
        to={`/lowongan/${state.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Detail Lowongan
      </Link>

      <section className="ui-card-compact mt-4 flex flex-wrap items-center gap-4 p-5">
        {company?.logo_url ? (
          <img src={company.logo_url} alt={company.name} className="company-logo-img h-14 w-14" />
        ) : (
          <div className="company-logo-fallback h-14 w-14 text-base">
            {getCompanyInitials(company?.name)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">{job.title}</h1>
          <p className="text-sm text-slate-600">{company?.name}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {job.location}
            </span>
            <span>{getEmploymentTypeLabel(job.employment_type)}</span>
            <span>{getWorkModeLabel(job.work_mode)}</span>
            <span className="inline-flex items-center gap-1 font-medium text-slate-700">
              <Wallet className="h-3.5 w-3.5 text-slate-400" />
              {formatSalaryRange(job)}
            </span>
          </div>
        </div>
      </section>

      {myApplication ? (
        <section className="ui-card mt-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-lg font-bold text-slate-900">Anda Sudah Melamar Lowongan Ini</h2>
          <p className="mt-1 text-sm text-slate-600">
            Berkas lamaran Anda sudah tercatat. Pantau status seleksi di halaman Lamaran Saya.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/lamaran-saya" className="ui-btn-primary">Buka Lamaran Saya</Link>
            <Link to={`/lowongan/${state.slug}`} className="ui-btn-secondary">Kembali ke Detail</Link>
          </div>
        </section>
      ) : state.user?.profile_status?.is_complete === false ? (
        <section className="ui-card mt-6">
          <h2 className="font-display text-lg font-semibold text-foreground">
            Lengkapi Data Profil Sebelum Melamar
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Agar perusahaan dapat mengenal dan menghubungi Anda, lengkapi data profil berikut terlebih dahulu:
          </p>
          <ul className="mt-4 list-disc space-y-1 rounded-xl border border-amber-200 bg-amber-50/70 py-3.5 pr-4 pl-8 text-sm text-amber-950">
            {(state.user.profile_status?.missing_fields || []).map((field) => (
              <li key={field}>{field}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/lengkapi-profil"
              state={{ returnTo: `/lowongan/${state.slug}/lamar` }}
              className="ui-btn-primary"
            >
              Lengkapi Profil Sekarang
            </Link>
            <Link to={`/lowongan/${state.slug}`} className="ui-btn-secondary">
              Kembali ke Detail
            </Link>
          </div>
        </section>
      ) : (
        <form onSubmit={state.handleSubmit} className="ui-card mt-6 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Formulir Lamaran Pekerjaan</h2>
            <p className="mt-1 text-sm text-slate-500">
              Unggah CV berformat PDF, tuliskan perkenalan singkat, dan sertakan hingga 3 tautan
              pendukung seperti GitHub, Portofolio, atau LinkedIn.
            </p>
          </div>

          {state.errorMessage ? <div className="ui-alert-error">{state.errorMessage}</div> : null}

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="ui-label">Berkas CV berformat PDF maksimal 5 MB</label>
              {!state.hasDefaultCv ? (
                <Link to="/profil" className="text-xs font-semibold text-primary hover:text-primary-deep hover:underline">
                  Simpan CV utama di Profil
                </Link>
              ) : null}
            </div>

            {state.hasDefaultCv ? (
              <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => state.setCvMode('default')}
                  className={`flex cursor-pointer flex-col items-start rounded-xl border p-3.5 text-left transition ${
                    state.cvMode === 'default'
                      ? 'border-primary bg-primary-soft/70 ring-2 ring-primary/15'
                      : 'border-border bg-card hover:border-hairline-input'
                  }`}
                >
                  <span className="text-sm font-semibold text-foreground">Pakai CV Utama Profil</span>
                  <span className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                    {state.user?.default_cv_original_name || 'cv-utama.pdf'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => state.setCvMode('upload')}
                  className={`flex cursor-pointer flex-col items-start rounded-xl border p-3.5 text-left transition ${
                    state.cvMode === 'upload'
                      ? 'border-primary bg-primary-soft/70 ring-2 ring-primary/15'
                      : 'border-border bg-card hover:border-hairline-input'
                  }`}
                >
                  <span className="text-sm font-semibold text-foreground">Unggah CV PDF Baru</span>
                  <span className="mt-0.5 text-xs text-muted-foreground">
                    Gunakan file khusus untuk lamaran ini
                  </span>
                </button>
              </div>
            ) : null}

            {state.hasDefaultCv && state.cvMode === 'default' ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary-soft/50 px-4 py-3 text-xs text-body-ink">
                <span className="inline-flex items-center gap-2 font-medium">
                  <FileText className="size-4 text-primary" />
                  {state.user?.default_cv_original_name || 'cv-utama.pdf'}
                </span>
                <button
                  type="button"
                  disabled={state.openingDefaultCv}
                  onClick={state.handleOpenDefaultCv}
                  className="cursor-pointer font-semibold text-primary-deep hover:underline disabled:opacity-60"
                >
                  {state.openingDefaultCv ? 'Membuka...' : 'Lihat Pratinjau CV'}
                </button>
              </div>
            ) : (
              <>
                <input
                  ref={state.cvInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={state.handleCvSelect}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => state.cvInputRef.current?.click()}
                  className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-hairline-input bg-canvas-soft px-4 py-6 text-sm font-medium text-body-ink transition hover:border-primary hover:bg-primary-soft/40"
                >
                  <Upload className="size-5 text-primary" />
                  <span className="truncate">
                    {state.cvFile ? state.cvFile.name : 'Klik untuk memilih file CV PDF'}
                  </span>
                </button>
              </>
            )}

            {state.fieldErrors.cv ? <p className="ui-field-error">{state.fieldErrors.cv[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="cover_letter" className="ui-label">Surat Lamaran Singkat</label>
            <textarea
              id="cover_letter"
              rows={5}
              value={state.coverLetter}
              onChange={(e) => state.setCoverLetter(e.target.value)}
              placeholder="Ceritakan pengalaman relevan dan alasan Anda cocok untuk posisi ini."
              className="ui-input mt-1.5"
            />
            {state.fieldErrors.cover_letter ? (
              <p className="ui-field-error">{state.fieldErrors.cover_letter[0]}</p>
            ) : null}
          </div>

          <div className="border-t border-slate-100 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <Globe className="size-4 text-primary" />
                  Tautan GitHub, Portofolio, atau Profil Lainnya
                </h3>
                <p className="text-xs text-slate-500">
                  Opsional. Anda dapat menambahkan hingga {state.maxLinks} tautan dengan label masing-masing.
                </p>
              </div>

              {state.portfolioLinks.length < state.maxLinks ? (
                <button
                  type="button"
                  onClick={state.handleAddLink}
                  className="ui-btn-secondary px-3 py-1.5 text-xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Tambah Tautan ({state.portfolioLinks.length}/{state.maxLinks})
                </button>
              ) : (
                <span className="text-xs font-medium text-slate-400">
                  Maksimal {state.maxLinks} tautan
                </span>
              )}
            </div>

            <div className="mt-4 space-y-3">
              {state.portfolioLinks.map((item, index) => (
                <div key={index} className="grid gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <label className="ui-label-xs">Label Tautan</label>
                    <input
                      type="text"
                      maxLength={50}
                      value={item.label}
                      onChange={(e) => state.handleLinkChange(index, 'label', e.target.value)}
                      placeholder="Contoh: GitHub"
                      className="ui-input py-2"
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <label className="ui-label-xs">Alamat URL</label>
                    <input
                      type="url"
                      value={item.url}
                      onChange={(e) => state.handleLinkChange(index, 'url', e.target.value)}
                      placeholder="https://github.com/username"
                      className="ui-input py-2"
                    />
                  </div>
                  <div className="flex items-end sm:col-span-1">
                    <button
                      type="button"
                      onClick={() => state.handleRemoveLink(index)}
                      title="Hapus tautan"
                      className="ui-btn-danger-soft h-9 w-full px-2"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
            <Link to={`/lowongan/${state.slug}`} className="ui-btn-secondary px-5">Batal</Link>
            <button type="submit" disabled={state.submitting} className="ui-btn-primary px-6">
              <Send className="h-4 w-4" />
              {state.submitting ? 'Mengirim Lamaran...' : 'Kirim Lamaran'}
            </button>
          </div>
        </form>
      )}
    </main>
  )
}

export default JobApplyPage
