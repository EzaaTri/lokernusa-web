import { useCallback, useEffect, useState } from 'react'
import { applicationService } from '../services/applicationService'

export function useMyApplications() {
  const [applications, setApplications] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 })
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [flashMessage, setFlashMessage] = useState('')
  const [confirmCancelId, setConfirmCancelId] = useState(null)
  const [cancelingId, setCancelingId] = useState(null)
  const [openingCvId, setOpeningCvId] = useState(null)

  const loadApplications = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const data = await applicationService.getMyApplications({
        status: statusFilter,
        page,
        per_page: 10,
      })
      setApplications(data.data || [])
      setMeta(data.meta || { current_page: 1, last_page: 1, total: 0 })
    } catch {
      setErrorMessage('Gagal memuat daftar lamaran Anda.')
    } finally {
      setLoading(false)
    }
  }, [statusFilter, page])

  useEffect(() => {
    loadApplications()
  }, [loadApplications])

  const handleFilterChange = (nextStatus) => {
    setStatusFilter(nextStatus)
    setPage(1)
  }

  const handleOpenCv = async (application) => {
    setOpeningCvId(application.id)
    setErrorMessage('')
    try {
      await applicationService.openCvPdf(application.id, application.cv_original_name)
    } catch {
      setErrorMessage('Gagal membuka file CV. Pastikan Anda masih masuk dan file tersedia.')
    } finally {
      setOpeningCvId(null)
    }
  }

  const handleCancel = async (applicationId) => {
    setCancelingId(applicationId)
    setErrorMessage('')
    setFlashMessage('')
    try {
      const data = await applicationService.cancelApplication(applicationId)
      setFlashMessage(data.message || 'Lamaran berhasil dibatalkan.')
      setConfirmCancelId(null)
      await loadApplications()
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Gagal membatalkan lamaran.')
    } finally {
      setCancelingId(null)
    }
  }

  return {
    applications,
    meta,
    statusFilter,
    page,
    loading,
    errorMessage,
    flashMessage,
    confirmCancelId,
    cancelingId,
    openingCvId,
    setPage,
    setFlashMessage,
    setConfirmCancelId,
    handleFilterChange,
    handleOpenCv,
    handleCancel,
  }
}
