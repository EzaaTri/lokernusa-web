import { Link } from 'react-router-dom'
import { AlertTriangle, Bell, Briefcase, Clock, PlusCircle, Save, Settings, Users } from 'lucide-react'
import DashboardShell from '@/components/layout/DashboardShell'
import { useAuth } from '@/context/AuthContext'
import { useCompanyJobForm } from '@/hooks/useCompanyJobForm'
import {
  EMPLOYMENT_TYPE_OPTIONS,
  JOB_STATUS_OPTIONS,
  WORK_MODE_OPTIONS,
} from '@/utils/jobFormatters'

function CompanyJobFormPage() {
  const { user } = useAuth()
  const profileStatus = user?.profile_status || {}
  const isProfileComplete = profileStatus.is_complete !== false
  const isVerified = Boolean(user?.company?.is_verified || profileStatus.is_verified)
  const canPostJobs = isProfileComplete && isVerified

  const {
    isEdit,
    categories,
    form,
    loadingInit,
    submitting,
    errorMessage,
    fieldErrors,
    handleChange,
    handleSubmit,
  } = useCompanyJobForm()

  const navItems = [
    { id: 'jobs', label: 'Ringkasan & Lowongan', icon: Briefcase, to: '/perusahaan/dasbor', active: isEdit },
    { id: 'create', label: 'Buat Lowongan', icon: PlusCircle, to: '/perusahaan/lowongan/buat', active: !isEdit },
    { id: 'applicants', label: 'Pelamar Masuk', icon: Users, to: '/perusahaan/pelamar' },
  ]

  const secondaryItems = [
    { id: 'profile', label: 'Profil & Logo', icon: Settings, to: '/profil' },
    { id: 'notifications', label: 'Notifikasi', icon: Bell, to: '/notifikasi' },
  ]

  return (
    <DashboardShell
      areaLabel="Area Perusahaan"
      title={isEdit ? 'Edit Lowongan Pekerjaan' : 'Buat Lowongan Pekerjaan'}
      subtitle="Lengkapi rincian posisi agar pelamar memahami tanggung jawab dan kualifikasinya."
      navItems={navItems}
      secondaryItems={secondaryItems}
    >
      {loadingInit ? (
        <div className="h-96 animate-pulse rounded-xl border border-border bg-card" />
      ) : !canPostJobs ? (
        <section className="ui-card flex flex-col items-start gap-4">
          {!isProfileComplete ? (
            <>
              <div className="flex items-center gap-2.5 text-amber-700">
                <AlertTriangle className="size-5" />
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Lengkapi Profil & Dokumen Legalitas Terlebih Dahulu
                </h2>
              </div>
              <p className="text-sm text-body-ink">
                Sebelum dapat memasang lowongan pekerjaan, lengkapi data perusahaan dan unggah surat legalitas resmi berikut:
              </p>
              <ul className="list-disc space-y-1 rounded-xl border border-amber-200 bg-amber-50/70 py-3.5 pr-4 pl-8 text-sm text-amber-950">
                {(profileStatus.missing_fields || []).map((field) => (
                  <li key={field}>{field}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/lengkapi-profil" className="ui-btn-primary">
                  Lengkapi Profil & Dokumen
                </Link>
                <Link to="/perusahaan/dasbor" className="ui-btn-secondary">
                  Kembali ke Dasbor
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2.5 text-primary">
                <Clock className="size-5" />
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Menunggu Verifikasi Admin LokerNusa
                </h2>
              </div>
              <p className="text-sm text-body-ink">
                Profil dan dokumen legalitas perusahaan Anda sudah lengkap dan sedang dalam antrean peninjauan Admin. Anda akan menerima notifikasi real-time segera setelah akun perusahaan diverifikasi dan diizinkan memasang lowongan.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/perusahaan/dasbor" className="ui-btn-primary">
                  Kembali ke Dasbor
                </Link>
                <Link to="/profil" className="ui-btn-secondary">
                  Lihat Profil & Dokumen
                </Link>
              </div>
            </>
          )}
        </section>
      ) : (
        <div className="flex flex-col gap-5">
          {errorMessage ? <div className="ui-alert-error">{errorMessage}</div> : null}

          <form onSubmit={handleSubmit} className="ui-card flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="title" className="ui-label">
                  Judul Lowongan
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Contoh: Backend Developer Laravel"
                  className="ui-input mt-1.5"
                />
                {fieldErrors.title ? <p className="ui-field-error">{fieldErrors.title[0]}</p> : null}
              </div>

              <div>
                <label htmlFor="category_id" className="ui-label">
                  Kategori Pekerjaan
                </label>
                <select
                  id="category_id"
                  name="category_id"
                  required
                  value={form.category_id}
                  onChange={handleChange}
                  className="ui-input mt-1.5"
                >
                  <option value="">Pilih kategori</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {fieldErrors.category_id ? (
                  <p className="ui-field-error">{fieldErrors.category_id[0]}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="location" className="ui-label">
                  Lokasi Kerja
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Contoh: Jakarta Selatan"
                  className="ui-input mt-1.5"
                />
                {fieldErrors.location ? (
                  <p className="ui-field-error">{fieldErrors.location[0]}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="employment_type" className="ui-label">
                  Tipe Pekerjaan
                </label>
                <select
                  id="employment_type"
                  name="employment_type"
                  value={form.employment_type}
                  onChange={handleChange}
                  className="ui-input mt-1.5"
                >
                  {EMPLOYMENT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="work_mode" className="ui-label">
                  Sistem Kerja
                </label>
                <select
                  id="work_mode"
                  name="work_mode"
                  value={form.work_mode}
                  onChange={handleChange}
                  className="ui-input mt-1.5"
                >
                  {WORK_MODE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="salary_min" className="ui-label">
                  Gaji Minimal per Bulan
                </label>
                <input
                  id="salary_min"
                  name="salary_min"
                  type="number"
                  min="0"
                  step="100000"
                  value={form.salary_min}
                  onChange={handleChange}
                  placeholder="Contoh: 7000000"
                  className="ui-input tabular-figures mt-1.5"
                />
                {fieldErrors.salary_min ? (
                  <p className="ui-field-error">{fieldErrors.salary_min[0]}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="salary_max" className="ui-label">
                  Gaji Maksimal per Bulan
                </label>
                <input
                  id="salary_max"
                  name="salary_max"
                  type="number"
                  min="0"
                  step="100000"
                  value={form.salary_max}
                  onChange={handleChange}
                  placeholder="Contoh: 12000000"
                  className="ui-input tabular-figures mt-1.5"
                />
                {fieldErrors.salary_max ? (
                  <p className="ui-field-error">{fieldErrors.salary_max[0]}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="deadline" className="ui-label">
                  Batas Akhir Lamaran
                </label>
                <input
                  id="deadline"
                  name="deadline"
                  type="date"
                  value={form.deadline}
                  onChange={handleChange}
                  className="ui-input mt-1.5"
                />
                {fieldErrors.deadline ? (
                  <p className="ui-field-error">{fieldErrors.deadline[0]}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="status" className="ui-label">
                  Status Tayang
                </label>
                <select
                  id="status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="ui-input mt-1.5"
                >
                  {JOB_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-body-ink">
              <input
                type="checkbox"
                name="is_salary_visible"
                checked={form.is_salary_visible}
                onChange={handleChange}
                className="size-4 rounded border-input accent-primary focus:ring-primary"
              />
              <span>Tampilkan rentang gaji secara publik pada halaman lowongan</span>
            </label>

            <div>
              <label htmlFor="description" className="ui-label">
                Deskripsi Pekerjaan
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={5}
                value={form.description}
                onChange={handleChange}
                placeholder="Jelaskan tanggung jawab utama, tim, dan lingkup kerja posisi ini."
                className="ui-input mt-1.5"
              />
              {fieldErrors.description ? (
                <p className="ui-field-error">{fieldErrors.description[0]}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="requirements" className="ui-label">
                Kualifikasi Pelamar
              </label>
              <textarea
                id="requirements"
                name="requirements"
                required
                rows={5}
                value={form.requirements}
                onChange={handleChange}
                placeholder="Tuliskan persyaratan pendidikan, pengalaman, dan keahlian."
                className="ui-input mt-1.5"
              />
              {fieldErrors.requirements ? (
                <p className="ui-field-error">{fieldErrors.requirements[0]}</p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border/80 pt-5">
              <Link to="/perusahaan/dasbor" className="ui-btn-secondary px-5">
                Batal
              </Link>
              <button type="submit" disabled={submitting} className="ui-btn-primary px-5">
                <Save className="size-4" />
                <span>
                  {submitting ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Publikasikan Lowongan'}
                </span>
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardShell>
  )
}

export default CompanyJobFormPage
