import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { applicationService } from '../services/applicationService'
import { toDateTimeLocalInput } from '../utils/applicationFormatters'

export function useCompanyApplicants() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [applications, setApplications] = useState([])
  const [companyJobs, setCompanyJobs] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 })

  const [jobFilter, setJobFilter] = useState(searchParams.get('job_vacancy_id') || '')
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '')
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)

  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [draftEdits, setDraftEdits] = useState({})
  const [savingId, setSavingId] = useState(null)
  const [savedNotice, setSavedNotice] = useState({ id: null, message: '' })
  const [openingCvId, setOpeningCvId] = useState(null)
  const [exportingCsv, setExportingCsv] = useState(false)

  const loadApplicants = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const data = await applicationService.getCompanyApplications({
        job_vacancy_id: jobFilter,
        status: statusFilter,
        search: searchTerm.trim(),
        page,
        per_page: 10,
      })
      const list = data.data || []
      setApplications(list)
      setCompanyJobs(data.company_jobs || [])
      setMeta(data.meta || { current_page: 1, last_page: 1, total: 0 })

      const initialDrafts = {}
      list.forEach((item) => {
        initialDrafts[item.id] = {
          status: item.status,
          company_notes: item.company_notes || '',
          interview_scheduled_at: toDateTimeLocalInput(item.interview_scheduled_at),
          interview_type: item.interview_type || 'online',
          interview_location: item.interview_location || '',
        }
      })
      setDraftEdits(initialDrafts)
    } catch {
      setErrorMessage('Gagal memuat daftar pelamar perusahaan.')
    } finally {
      setLoading(false)
    }
  }, [jobFilter, statusFilter, searchTerm, page])

  useEffect(() => {
    loadApplicants()
  }, [loadApplicants])

  const syncParams = (nextJob, nextStatus) => {
    const nextParams = {}
    if (nextJob) nextParams.job_vacancy_id = nextJob
    if (nextStatus) nextParams.status = nextStatus
    setSearchParams(nextParams)
  }

  const handleJobFilterChange = (value) => {
    setJobFilter(value)
    setPage(1)
    syncParams(value, statusFilter)
  }

  const handleStatusFilterChange = (value) => {
    setStatusFilter(value)
    setPage(1)
    syncParams(jobFilter, value)
  }

  const handleSearchChange = (value) => {
    setSearchTerm(value)
    setPage(1)
  }

  const handleDraftChange = (applicationId, field, value) => {
    setDraftEdits((prev) => ({
      ...prev,
      [applicationId]: {
        ...(prev[applicationId] || {}),
        [field]: value,
      },
    }))
    if (savedNotice.id === applicationId) {
      setSavedNotice({ id: null, message: '' })
    }
  }

  const handleSaveStatus = async (applicationId) => {
    const draft = draftEdits[applicationId]
    if (!draft) return

    setSavingId(applicationId)
    setErrorMessage('')
    setSavedNotice({ id: null, message: '' })

    const payload = {
      status: draft.status,
      company_notes: draft.company_notes || null,
    }

    if (draft.status === 'interview') {
      payload.interview_scheduled_at = draft.interview_scheduled_at
        ? new Date(draft.interview_scheduled_at).toISOString()
        : null
      payload.interview_type = draft.interview_type || 'online'
      payload.interview_location = draft.interview_location?.trim() || null
    }

    try {
      const data = await applicationService.updateApplicationStatus(applicationId, payload)
      setApplications((prev) =>
        prev.map((item) => (item.id === applicationId ? data.application : item))
      )
      setSavedNotice({
        id: applicationId,
        message: data.message || 'Status tersimpan.',
      })
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Gagal memperbarui status lamaran.')
    } finally {
      setSavingId(null)
    }
  }

  const handleOpenCv = async (application) => {
    setOpeningCvId(application.id)
    setErrorMessage('')
    try {
      await applicationService.openCvPdf(application.id, application.cv_original_name)
    } catch {
      setErrorMessage('Gagal membuka file CV pelamar.')
    } finally {
      setOpeningCvId(null)
    }
  }

  const handleExportCsv = async () => {
    setExportingCsv(true)
    setErrorMessage('')
    try {
      await applicationService.exportCompanyApplicationsCsv({
        job_vacancy_id: jobFilter,
        status: statusFilter,
        search: searchTerm.trim(),
      })
    } catch {
      setErrorMessage('Gagal mengekspor daftar pelamar ke CSV.')
    } finally {
      setExportingCsv(false)
    }
  }

  return {
    applications,
    companyJobs,
    meta,
    jobFilter,
    statusFilter,
    searchTerm,
    page,
    loading,
    errorMessage,
    draftEdits,
    savingId,
    savedNotice,
    openingCvId,
    exportingCsv,
    setPage,
    handleJobFilterChange,
    handleStatusFilterChange,
    handleSearchChange,
    handleDraftChange,
    handleSaveStatus,
    handleOpenCv,
    handleExportCsv,
  }
}
