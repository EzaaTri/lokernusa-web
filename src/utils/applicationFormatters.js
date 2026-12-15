export const APPLICATION_STATUS_OPTIONS = [
  { value: 'submitted', label: 'Dikirim' },
  { value: 'reviewed', label: 'Ditinjau' },
  { value: 'interview', label: 'Wawancara' },
  { value: 'accepted', label: 'Diterima' },
  { value: 'rejected', label: 'Ditolak' },
]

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
