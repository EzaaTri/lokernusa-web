import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Briefcase, Save } from 'lucide-react'
import { jobService } from '../services/jobService'
import {
  EMPLOYMENT_TYPE_OPTIONS,
  JOB_STATUS_OPTIONS,
  WORK_MODE_OPTIONS,
} from '../utils/jobFormatters'

function CompanyJobFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [categories, setCategories] = useState([])
  const [loadingInit, setLoadingInit] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const [form, setForm] = useState({
    category_id: '',
    title: '',
    location: '',
    employment_type: 'full_time',
    work_mode: 'wfo',
    salary_min: '',
    salary_max: '',
    is_salary_visible: true,
    deadline: '',
    description: '',
    requirements: '',
    status: 'published',
  })

  useEffect(() => {
    let active = true
    setLoadingInit(true)
    setErrorMessage('')

    const tasks = [jobService.getCategories()]
    if (isEdit) {
      tasks.push(jobService.getCompanyJobDetail(id))
    }

    Promise.all(tasks)
      .then(([catData, jobData]) => {
        if (!active) return
        const categoryList = catData.categories || []
        setCategories(categoryList)

        if (isEdit && jobData?.job) {
          const item = jobData.job
          setForm({
            category_id: String(item.category_id || ''),
            title: item.title || '',
            location: item.location || '',
            employment_type: item.employment_type || 'full_time',
            work_mode: item.work_mode || 'wfo',
            salary_min: item.salary_min ?? '',
            salary_max: item.salary_max ?? '',
            is_salary_visible: Boolean(item.is_salary_visible),
            deadline: item.deadline || '',
            description: item.description || '',
            requirements: item.requirements || '',
            status: item.status || 'published',
          })
        } else if (categoryList.length > 0) {
          setForm((prev) => ({
            ...prev,
            category_id: prev.category_id || String(categoryList[0].id),
          }))
        }
      })
      .catch((err) => {
        if (!active) return
        setErrorMessage(
          err.response?.data?.message || 'Gagal memuat data formulir lowongan pekerjaan.'
        )
      })
      .finally(() => {
        if (active) setLoadingInit(false)
      })

    return () => {
      active = false
    }
  }, [id, isEdit])

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setErrorMessage('')
    setFieldErrors({})

    const payload = {
      category_id: Number(form.category_id),
      title: form.title,
      location: form.location,
      employment_type: form.employment_type,
      work_mode: form.work_mode,
      salary_min: form.salary_min === '' ? null : Number(form.salary_min),
      salary_max: form.salary_max === '' ? null : Number(form.salary_max),
      is_salary_visible: form.is_salary_visible,
      deadline: form.deadline || null,
      description: form.description,
      requirements: form.requirements,
      status: form.status,
    }

    try {
      if (isEdit) {
        await jobService.updateCompanyJob(id, payload)
      } else {
        await jobService.createCompanyJob(payload)
      }
      navigate('/perusahaan/dasbor', {
        replace: true,
        state: {
          flashMessage: isEdit
            ? 'Lowongan pekerjaan berhasil diperbarui.'
            : 'Lowongan pekerjaan baru berhasil dibuat.',
        },
      })
    } catch (error) {
      const responseData = error.response?.data
      setFieldErrors(responseData?.errors || {})
      setErrorMessage(
        responseData?.message || 'Gagal menyimpan lowongan. Periksa kembali isian formulir.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loadingInit) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="h-96 animate-pulse rounded-3xl border border-slate-200 bg-white p-8" />
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        to="/perusahaan/dasbor"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-blue-600"
      >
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
            Lengkapi rincian posisi agar pelamar dapat memahami tanggung jawab dan kualifikasinya.
          </p>
        </div>
      </div>

      {errorMessage ? (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {errorMessage}
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="title" className="block text-sm font-medium text-slate-700">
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
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
            {fieldErrors.title ? (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.title[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="category_id" className="block text-sm font-medium text-slate-700">
              Kategori Pekerjaan
            </label>
            <select
              id="category_id"
              name="category_id"
              required
              value={form.category_id}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            >
              <option value="">Pilih kategori</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {fieldErrors.category_id ? (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.category_id[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-slate-700">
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
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
            {fieldErrors.location ? (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.location[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="employment_type" className="block text-sm font-medium text-slate-700">
              Tipe Pekerjaan
            </label>
            <select
              id="employment_type"
              name="employment_type"
              value={form.employment_type}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            >
              {EMPLOYMENT_TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="work_mode" className="block text-sm font-medium text-slate-700">
              Sistem Kerja
            </label>
            <select
              id="work_mode"
              name="work_mode"
              value={form.work_mode}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            >
              {WORK_MODE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="salary_min" className="block text-sm font-medium text-slate-700">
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
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
            {fieldErrors.salary_min ? (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.salary_min[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="salary_max" className="block text-sm font-medium text-slate-700">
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
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
            {fieldErrors.salary_max ? (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.salary_max[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="deadline" className="block text-sm font-medium text-slate-700">
              Batas Akhir Lamaran
            </label>
            <input
              id="deadline"
              name="deadline"
              type="date"
              value={form.deadline}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
            {fieldErrors.deadline ? (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.deadline[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-slate-700">
              Status Tayang
            </label>
            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            >
              {JOB_STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            name="is_salary_visible"
            checked={form.is_salary_visible}
            onChange={handleChange}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          Tampilkan rentang gaji secara publik pada halaman lowongan
        </label>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-700">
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
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
          {fieldErrors.description ? (
            <p className="mt-1 text-xs text-rose-600">{fieldErrors.description[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="requirements" className="block text-sm font-medium text-slate-700">
            Kualifikasi Pelamar
          </label>
          <textarea
            id="requirements"
            name="requirements"
            required
            rows={5}
            value={form.requirements}
            onChange={handleChange}
            placeholder="Tuliskan persyaratan pendidikan, pengalaman, dan keahlian yang dibutuhkan."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
          {fieldErrors.requirements ? (
            <p className="mt-1 text-xs text-rose-600">{fieldErrors.requirements[0]}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
          <Link
            to="/perusahaan/dasbor"
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {submitting ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Publikasikan Lowongan'}
          </button>
        </div>
      </form>
    </main>
  )
}

export default CompanyJobFormPage
