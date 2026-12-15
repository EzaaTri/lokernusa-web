import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { adminService } from '../services/adminService'

export function useAdminDashboard() {
  const { user: currentUser } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [flashMessage, setFlashMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const [overview, setOverview] = useState({ stats: {}, recent_jobs: [], recent_users: [] })
  const [categories, setCategories] = useState([])
  const [companies, setCompanies] = useState([])
  const [jobs, setJobs] = useState([])
  const [users, setUsers] = useState([])

  const [categorySearch, setCategorySearch] = useState('')
  const [companySearch, setCompanySearch] = useState('')
  const [companyVerifiedFilter, setCompanyVerifiedFilter] = useState('')
  const [jobSearch, setJobSearch] = useState('')
  const [jobStatusFilter, setJobStatusFilter] = useState('')
  const [userSearch, setUserSearch] = useState('')
  const [userRoleFilter, setUserRoleFilter] = useState('')
  const [userActiveFilter, setUserActiveFilter] = useState('')

  const loadActiveTab = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      if (activeTab === 'overview') {
        const data = await adminService.getDashboard()
        setOverview(data)
      } else if (activeTab === 'categories') {
        const data = await adminService.getCategories({ search: categorySearch.trim() })
        setCategories(data.categories || [])
      } else if (activeTab === 'companies') {
        const data = await adminService.getCompanies({
          search: companySearch.trim(),
          verified: companyVerifiedFilter,
          per_page: 25,
        })
        setCompanies(data.data || [])
      } else if (activeTab === 'jobs') {
        const data = await adminService.getJobs({
          search: jobSearch.trim(),
          status: jobStatusFilter,
          per_page: 25,
        })
        setJobs(data.data || [])
      } else if (activeTab === 'users') {
        const data = await adminService.getUsers({
          search: userSearch.trim(),
          role: userRoleFilter,
          is_active: userActiveFilter,
          per_page: 25,
        })
        setUsers(data.data || [])
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Gagal memuat data Dasbor Admin.')
    } finally {
      setLoading(false)
    }
  }, [
    activeTab,
    categorySearch,
    companySearch,
    companyVerifiedFilter,
    jobSearch,
    jobStatusFilter,
    userSearch,
    userRoleFilter,
    userActiveFilter,
  ])

  useEffect(() => {
    loadActiveTab()
  }, [loadActiveTab])

  const runAction = async (id, actionFn) => {
    setBusyId(id)
    setFlashMessage('')
    setErrorMessage('')
    try {
      const res = await actionFn()
      if (res?.message) setFlashMessage(res.message)
      await loadActiveTab()
      return true
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Terjadi kesalahan saat memproses aksi.')
      return false
    } finally {
      setBusyId(null)
    }
  }

  const handleTabChange = (tab) => {
    setFlashMessage('')
    setErrorMessage('')
    setActiveTab(tab)
  }

  return {
    currentUser,
    isSuperAdmin: currentUser?.role === 'super_admin',
    activeTab,
    loading,
    busyId,
    flashMessage,
    errorMessage,
    overview,
    categories,
    companies,
    jobs,
    users,
    categorySearch,
    companySearch,
    companyVerifiedFilter,
    jobSearch,
    jobStatusFilter,
    userSearch,
    userRoleFilter,
    userActiveFilter,
    setFlashMessage,
    setCategorySearch,
    setCompanySearch,
    setCompanyVerifiedFilter,
    setJobSearch,
    setJobStatusFilter,
    setUserSearch,
    setUserRoleFilter,
    setUserActiveFilter,
    handleTabChange,
    createCategory: (payload) => runAction('create-category', () => adminService.createCategory(payload)),
    updateCategory: (id, payload) => runAction(id, () => adminService.updateCategory(id, payload)),
    deleteCategory: (id) => runAction(id, () => adminService.deleteCategory(id)),
    toggleCompanyVerify: (id) => runAction(id, () => adminService.toggleCompanyVerify(id)),
    openCompanyDocument: async (company) => {
      setBusyId(`doc-${company.id}`)
      setErrorMessage('')
      try {
        await adminService.openCompanyVerificationDocument(
          company.id,
          company.verification_document_original_name || 'dokumen-verifikasi'
        )
      } catch (err) {
        setErrorMessage(err.response?.data?.message || 'Gagal membuka dokumen verifikasi perusahaan.')
      } finally {
        setBusyId(null)
      }
    },
    updateJobStatus: (id, status) => runAction(id, () => adminService.updateJobStatus(id, status)),
    deleteJob: (id) => runAction(id, () => adminService.deleteJob(id)),
    createAdmin: (payload) => runAction('create-admin', () => adminService.createAdmin(payload)),
    toggleUserActive: (id) => runAction(id, () => adminService.toggleUserActive(id)),
    deleteUser: (id, reason = '') => runAction(id, () => adminService.deleteUser(id, reason)),
  }
}
