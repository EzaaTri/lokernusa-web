import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { jobService } from '../services/jobService'

const DEFAULT_STATS = {
  total_jobs: 0,
  published_jobs: 0,
  draft_jobs: 0,
  closed_jobs: 0,
  total_applications: 0,
  pending_applications: 0,
}

export function useCompanyDashboard() {
  const { user } = useAuth()
  const location = useLocation()

  const [stats, setStats] = useState(DEFAULT_STATS)
  const [monthlyTrends, setMonthlyTrends] = useState([])
  const [company, setCompany] = useState(user?.company || null)
  const [jobs, setJobs] = useState([])
  const [statusFilter, setStatusFilter] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [flashMessage, setFlashMessage] = useState(location.state?.flashMessage || '')
  const [errorMessage, setErrorMessage] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const [dashboardData, jobsData] = await Promise.all([
        jobService.getCompanyDashboard(),
        jobService.getCompanyJobs({
          status: statusFilter,
          search: searchTerm.trim(),
          per_page: 20,
        }),
      ])
      setStats(dashboardData.stats || DEFAULT_STATS)
      setMonthlyTrends(dashboardData.trends?.monthly || [])
      if (dashboardData.company) setCompany(dashboardData.company)
      setJobs(jobsData.data || [])
    } catch {
      setErrorMessage('Gagal memuat data dasbor perusahaan.')
    } finally {
      setLoading(false)
    }
  }, [statusFilter, searchTerm])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleDelete = async (jobId) => {
    setDeletingId(jobId)
    setErrorMessage('')
    try {
      const data = await jobService.deleteCompanyJob(jobId)
      setFlashMessage(data.message || 'Lowongan pekerjaan berhasil dihapus.')
      setConfirmDeleteId(null)
      await loadData()
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Gagal menghapus lowongan.')
    } finally {
      setDeletingId(null)
    }
  }

  return {
    user,
    company,
    stats,
    monthlyTrends,
    jobs,
    statusFilter,
    searchTerm,
    loading,
    flashMessage,
    errorMessage,
    confirmDeleteId,
    deletingId,
    setStatusFilter,
    setSearchTerm,
    setFlashMessage,
    setConfirmDeleteId,
    handleDelete,
  }
}
