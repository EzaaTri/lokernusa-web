import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { applicationService } from '../services/applicationService'
import { authService } from '../services/authService'
import { jobService } from '../services/jobService'

const MAX_PORTFOLIO_LINKS = 3

export function useJobApplyForm() {
  const { slug } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const cvInputRef = useRef(null)

  const hasDefaultCv = Boolean(user?.has_default_cv)

  const [job, setJob] = useState(null)
  const [myApplication, setMyApplication] = useState(null)
  const [loadingJob, setLoadingJob] = useState(true)
  const [loadError, setLoadError] = useState('')

  const [cvMode, setCvMode] = useState(() => (user?.has_default_cv ? 'default' : 'upload'))
  const [cvFile, setCvFile] = useState(null)
  const [openingDefaultCv, setOpeningDefaultCv] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')
  const [portfolioLinks, setPortfolioLinks] = useState([{ label: 'GitHub', url: '' }])
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  useEffect(() => {
    let active = true
    setLoadingJob(true)
    setLoadError('')

    jobService
      .getPublicJobDetail(slug)
      .then((data) => {
        if (!active) return
        setJob(data.job)
        setMyApplication(data.my_application || null)
      })
      .catch((err) => {
        if (!active) return
        setJob(null)
        setLoadError(
          err.response?.data?.message || 'Lowongan pekerjaan tidak ditemukan atau sudah ditutup.'
        )
      })
      .finally(() => {
        if (active) setLoadingJob(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  const handleCvSelect = (event) => {
    setCvFile(event.target.files?.[0] || null)
    setFieldErrors((prev) => ({ ...prev, cv: undefined }))
    setErrorMessage('')
  }

  const handleOpenDefaultCv = async () => {
    setOpeningDefaultCv(true)
    setErrorMessage('')
    try {
      await authService.openDefaultCvPdf(user?.default_cv_original_name || 'cv-utama.pdf')
    } catch {
      setErrorMessage('Gagal membuka CV utama dari profil.')
    } finally {
      setOpeningDefaultCv(false)
    }
  }

  const handleAddLink = () => {
    if (portfolioLinks.length >= MAX_PORTFOLIO_LINKS) return
    const defaultLabels = ['GitHub', 'Portofolio Web', 'LinkedIn']
    const nextLabel = defaultLabels[portfolioLinks.length] || ''
    setPortfolioLinks((prev) => [...prev, { label: nextLabel, url: '' }])
  }

  const handleRemoveLink = (index) => {
    setPortfolioLinks((prev) => prev.filter((_, idx) => idx !== index))
    setErrorMessage('')
  }

  const handleLinkChange = (index, field, value) => {
    setPortfolioLinks((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    )
    setFieldErrors((prev) => ({ ...prev, portfolio_links: undefined }))
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const useDefault = cvMode === 'default' && hasDefaultCv

    if (!useDefault && !cvFile) {
      setFieldErrors({ cv: ['Silakan pilih file CV berformat PDF terlebih dahulu.'] })
      return
    }

    const filledLinks = portfolioLinks
      .map((item) => ({
        label: item.label.trim(),
        url: item.url.trim(),
      }))
      .filter((item) => item.label !== '' || item.url !== '')

    for (let i = 0; i < filledLinks.length; i += 1) {
      if (!filledLinks[i].label || !filledLinks[i].url) {
        setErrorMessage(`Lengkapi label dan URL pada tautan nomor ${i + 1}, atau hapus baris kosongnya.`)
        return
      }
    }

    setSubmitting(true)
    setErrorMessage('')
    setFieldErrors({})

    const formData = new FormData()
    if (useDefault) {
      formData.append('use_default_cv', '1')
    } else {
      formData.append('cv', cvFile)
    }
    if (coverLetter.trim()) {
      formData.append('cover_letter', coverLetter.trim())
    }
    if (filledLinks.length > 0) {
      formData.append('portfolio_links', JSON.stringify(filledLinks))
    }

    try {
      const data = await applicationService.applyJob(slug, formData)
      navigate(`/lowongan/${slug}`, {
        replace: true,
        state: {
          appliedSuccess: data.message || 'Lamaran pekerjaan berhasil dikirim.',
        },
      })
    } catch (error) {
      const res = error.response?.data
      setFieldErrors(res?.errors || {})
      setErrorMessage(res?.message || 'Gagal mengirim lamaran pekerjaan.')
    } finally {
      setSubmitting(false)
    }
  }

  return {
    slug,
    user,
    hasDefaultCv,
    job,
    myApplication,
    loadingJob,
    loadError,
    cvInputRef,
    cvMode,
    cvFile,
    openingDefaultCv,
    coverLetter,
    portfolioLinks,
    maxLinks: MAX_PORTFOLIO_LINKS,
    submitting,
    errorMessage,
    fieldErrors,
    setCvMode,
    setCoverLetter,
    handleCvSelect,
    handleOpenDefaultCv,
    handleAddLink,
    handleRemoveLink,
    handleLinkChange,
    handleSubmit,
  }
}
