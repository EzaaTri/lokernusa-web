import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { jobService } from '../services/jobService'

export function useCompanyJobForm() {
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
    if (isEdit) tasks.push(jobService.getCompanyJobDetail(id))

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
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setErrorMessage('')
    setFieldErrors({})

    const payload = {
      category_id: form.category_id,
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
      if (isEdit) await jobService.updateCompanyJob(id, payload)
      else await jobService.createCompanyJob(payload)

      navigate('/perusahaan/dasbor', {
        replace: true,
        state: {
          flashMessage: isEdit
            ? 'Lowongan pekerjaan berhasil diperbarui.'
            : 'Lowongan pekerjaan baru berhasil dibuat.',
        },
      })
    } catch (error) {
      const res = error.response?.data
      setFieldErrors(res?.errors || {})
      setErrorMessage(res?.message || 'Gagal menyimpan lowongan. Periksa kembali isian formulir.')
    } finally {
      setSubmitting(false)
    }
  }

  return {
    isEdit,
    categories,
    form,
    loadingInit,
    submitting,
    errorMessage,
    fieldErrors,
    handleChange,
    handleSubmit,
  }
}
