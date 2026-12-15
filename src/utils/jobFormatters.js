export const EMPLOYMENT_TYPE_OPTIONS = [
  { value: 'full_time', label: 'Penuh Waktu' },
  { value: 'part_time', label: 'Paruh Waktu' },
  { value: 'contract', label: 'Kontrak' },
  { value: 'internship', label: 'Magang' },
  { value: 'freelance', label: 'Freelance' },
]

export const WORK_MODE_OPTIONS = [
  { value: 'wfo', label: 'WFO' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'remote', label: 'Remote' },
]

export const JOB_STATUS_OPTIONS = [
  { value: 'published', label: 'Aktif' },
  { value: 'draft', label: 'Draf' },
  { value: 'closed', label: 'Ditutup' },
]

export const SORT_OPTIONS = [
  { value: 'latest', label: 'Terbaru' },
  { value: 'highest_salary', label: 'Gaji Tertinggi' },
  { value: 'deadline_soon', label: 'Batas Lamaran Terdekat' },
]

export function getEmploymentTypeLabel(value) {
  return EMPLOYMENT_TYPE_OPTIONS.find((item) => item.value === value)?.label || value || '-'
}

export function getWorkModeLabel(value) {
  return WORK_MODE_OPTIONS.find((item) => item.value === value)?.label || value || '-'
}

export function getJobStatusMeta(status) {
  if (status === 'published') {
    return {
      label: 'Aktif',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    }
  }
  if (status === 'draft') {
    return {
      label: 'Draf',
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    }
  }
  return {
    label: 'Ditutup',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
  }
}

export function formatRupiah(amount) {
  if (amount === null || amount === undefined || amount === '') {
    return ''
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(amount))
}

export function formatSalaryRange(job) {
  if (!job?.is_salary_visible) {
    return 'Gaji dirahasiakan'
  }
  const hasMin = job?.salary_min !== null && job?.salary_min !== undefined
  const hasMax = job?.salary_max !== null && job?.salary_max !== undefined

  if (hasMin && hasMax) {
    if (Number(job.salary_min) === Number(job.salary_max)) {
      return formatRupiah(job.salary_min)
    }
    return `${formatRupiah(job.salary_min)} - ${formatRupiah(job.salary_max)}`
  }
  if (hasMin) {
    return `Mulai ${formatRupiah(job.salary_min)}`
  }
  if (hasMax) {
    return `Hingga ${formatRupiah(job.salary_max)}`
  }
  return 'Negosiasi'
}

export function formatIndonesianDate(dateString) {
  if (!dateString) return 'Tidak dibatasi'
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export function getCompanyInitials(name) {
  if (!name) return 'LN'
  const words = name
    .replace(/^(PT|CV|UD)\s+/i, '')
    .trim()
    .split(/\s+/)
  return words
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')
}
