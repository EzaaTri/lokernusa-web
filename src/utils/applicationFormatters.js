export const APPLICATION_STATUS_OPTIONS = [
  { value: 'submitted', label: 'Dikirim' },
  { value: 'reviewed', label: 'Ditinjau' },
  { value: 'interview', label: 'Wawancara' },
  { value: 'accepted', label: 'Diterima' },
  { value: 'rejected', label: 'Ditolak' },
]

export const INTERVIEW_TYPE_OPTIONS = [
  { value: 'online', label: 'Online' },
  { value: 'onsite', label: 'Tatap Muka' },
]

export function getInterviewTypeLabel(type) {
  if (type === 'onsite') return 'Tatap Muka'
  return 'Online'
}

export function formatInterviewDateTime(dateString) {
  if (!dateString) return '-'
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString
  return `${new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)} WIB`
}

export function toDateTimeLocalInput(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function getApplicationStatusMeta(status) {
  switch (status) {
    case 'submitted':
      return {
        label: 'Dikirim',
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
      }
    case 'reviewed':
      return {
        label: 'Ditinjau',
        badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      }
    case 'interview':
      return {
        label: 'Wawancara',
        badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
      }
    case 'accepted':
      return {
        label: 'Diterima',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      }
    case 'rejected':
      return {
        label: 'Ditolak',
        badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
      }
    default:
      return {
        label: status || '-',
        badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
      }
  }
}
