import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { applicationService } from '../services/applicationService'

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
  const [savedId, setSavedId] = useState(null)
  const [openingCvId, setOpeningCvId] = useState(null)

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
    if (savedId === applicationId) setSavedId(null)
  }

  const handleSaveStatus = async (applicationId) => {
    const draft = draftEdits[applicationId]
    if (!draft) return

    setSavingId(applicationId)
    setErrorMessage('')
    setSavedId(null)

    try {
      const data = await applicationService.updateApplicationStatus(applicationId, {
        status: draft.status,
        company_notes: draft.company_notes || null,
      })
      setApplications((prev) =>
        prev.map((item) => (item.id === applicationId ? data.application : item))
      )
      setSavedId(applicationId)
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
    savedId,
    openingCvId,
    setPage,
    handleJobFilterChange,
    handleStatusFilterChange,
    handleSearchChange,
    handleDraftChange,
    handleSaveStatus,
    handleOpenCv,
  }
}
