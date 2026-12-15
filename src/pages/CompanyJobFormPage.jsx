import { Link } from 'react-router-dom'
import { ArrowLeft, Briefcase, Save } from 'lucide-react'
import { useCompanyJobForm } from '../hooks/useCompanyJobForm'
import {
  EMPLOYMENT_TYPE_OPTIONS,
  JOB_STATUS_OPTIONS,
  WORK_MODE_OPTIONS,
} from '../utils/jobFormatters'

function CompanyJobFormPage() {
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

  if (loadingInit) {
    return (
      <main className="page-container-form">
        <div className="h-96 animate-pulse rounded-3xl border border-slate-200 bg-white" />
      </main>
    )
  }

  return (
    <main className="page-container-form">
      <Link to="/perusahaan/dasbor" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600">
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Dasbor Perusahaan
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Briefcase className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {isEdit ? 'Edit Lowongan Pekerjaan' : 'Buat Lowongan Pekerjaan Baru'}
          </h1>
          <p className="text-sm text-slate-600">
            Lengkapi rincian posisi agar pelamar memahami tanggung jawab dan kualifikasinya.
          </p>
        </div>
      </div>

      {errorMessage ? <div className="ui-alert-error mt-6">{errorMessage}</div> : null}

      <form onSubmit={handleSubmit} className="ui-card mt-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="title" className="ui-label">Judul Lowongan</label>
            <input id="title" name="title" type="text" required value={form.title} onChange={handleChange} placeholder="Contoh: Backend Developer Laravel" className="ui-input mt-1.5" />
            {fieldErrors.title ? <p className="ui-field-error">{fieldErrors.title[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="category_id" className="ui-label">Kategori Pekerjaan</label>
            <select id="category_id" name="category_id" required value={form.category_id} onChange={handleChange} className="ui-input mt-1.5">
              <option value="">Pilih kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            {fieldErrors.category_id ? <p className="ui-field-error">{fieldErrors.category_id[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="location" className="ui-label">Lokasi Kerja</label>
            <input id="location" name="location" type="text" required value={form.location} onChange={handleChange} placeholder="Contoh: Jakarta Selatan" className="ui-input mt-1.5" />
            {fieldErrors.location ? <p className="ui-field-error">{fieldErrors.location[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="employment_type" className="ui-label">Tipe Pekerjaan</label>
            <select id="employment_type" name="employment_type" value={form.employment_type} onChange={handleChange} className="ui-input mt-1.5">
              {EMPLOYMENT_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="work_mode" className="ui-label">Sistem Kerja</label>
            <select id="work_mode" name="work_mode" value={form.work_mode} onChange={handleChange} className="ui-input mt-1.5">
              {WORK_MODE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="salary_min" className="ui-label">Gaji Minimal per Bulan</label>
            <input id="salary_min" name="salary_min" type="number" min="0" step="100000" value={form.salary_min} onChange={handleChange} placeholder="Contoh: 7000000" className="ui-input mt-1.5" />
            {fieldErrors.salary_min ? <p className="ui-field-error">{fieldErrors.salary_min[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="salary_max" className="ui-label">Gaji Maksimal per Bulan</label>
            <input id="salary_max" name="salary_max" type="number" min="0" step="100000" value={form.salary_max} onChange={handleChange} placeholder="Contoh: 12000000" className="ui-input mt-1.5" />
            {fieldErrors.salary_max ? <p className="ui-field-error">{fieldErrors.salary_max[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="deadline" className="ui-label">Batas Akhir Lamaran</label>
            <input id="deadline" name="deadline" type="date" value={form.deadline} onChange={handleChange} className="ui-input mt-1.5" />
            {fieldErrors.deadline ? <p className="ui-field-error">{fieldErrors.deadline[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="status" className="ui-label">Status Tayang</label>
            <select id="status" name="status" value={form.status} onChange={handleChange} className="ui-input mt-1.5">
              {JOB_STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-slate-700">
          <input type="checkbox" name="is_salary_visible" checked={form.is_salary_visible} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
          Tampilkan rentang gaji secara publik pada halaman lowongan
        </label>

        <div>
          <label htmlFor="description" className="ui-label">Deskripsi Pekerjaan</label>
          <textarea id="description" name="description" required rows={5} value={form.description} onChange={handleChange} placeholder="Jelaskan tanggung jawab utama, tim, dan lingkup kerja posisi ini." className="ui-input mt-1.5" />
          {fieldErrors.description ? <p className="ui-field-error">{fieldErrors.description[0]}</p> : null}
        </div>

        <div>
          <label htmlFor="requirements" className="ui-label">Kualifikasi Pelamar</label>
          <textarea id="requirements" name="requirements" required rows={5} value={form.requirements} onChange={handleChange} placeholder="Tuliskan persyaratan pendidikan, pengalaman, dan keahlian." className="ui-input mt-1.5" />
          {fieldErrors.requirements ? <p className="ui-field-error">{fieldErrors.requirements[0]}</p> : null}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
          <Link to="/perusahaan/dasbor" className="ui-btn-secondary px-5">Batal</Link>
          <button type="submit" disabled={submitting} className="ui-btn-primary px-5">
            <Save className="h-4 w-4" />
            {submitting ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Publikasikan Lowongan'}
          </button>
        </div>
      </form>
    </main>
  )
}

export default CompanyJobFormPage
