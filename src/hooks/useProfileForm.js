import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services/authService'

export function useProfileForm() {
  const { user, setUser } = useAuth()
  const avatarInputRef = useRef(null)
  const defaultCvInputRef = useRef(null)
  const companyLogoInputRef = useRef(null)
  const verificationDocInputRef = useRef(null)

  const [profileForm, setProfileForm] = useState({
    name: '',
    phone: '',
    city: '',
    bio: '',
    company_name: '',
    company_industry: '',
    company_location: '',
    company_website: '',
    company_description: '',
    verification_document_type: '',
    verification_document_number: '',
  })
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState('')
  const [removeAvatar, setRemoveAvatar] = useState(false)

  const [companyLogoFile, setCompanyLogoFile] = useState(null)
  const [companyLogoPreview, setCompanyLogoPreview] = useState('')
  const [removeCompanyLogo, setRemoveCompanyLogo] = useState(false)

  const [verificationDocFile, setVerificationDocFile] = useState(null)
  const [removeVerificationDoc, setRemoveVerificationDoc] = useState(false)
  const [openingVerificationDoc, setOpeningVerificationDoc] = useState(false)

  const [defaultCvFile, setDefaultCvFile] = useState(null)
  const [removeDefaultCv, setRemoveDefaultCv] = useState(false)
  const [openingDefaultCv, setOpeningDefaultCv] = useState(false)

  const [savingProfile, setSavingProfile] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')
  const [profileError, setProfileError] = useState('')
  const [profileFieldErrors, setProfileFieldErrors] = useState({})

  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    password: '',
    password_confirmation: '',
  })
  const [passwordModalOpen, setPasswordModalOpen] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [passwordFieldErrors, setPasswordFieldErrors] = useState({})

  useEffect(() => {
    if (!user) return
    setProfileForm({
      name: user.name || '',
      phone: user.phone || '',
      city: user.city || '',
      bio: user.bio || '',
      company_name: user.company?.name || '',
      company_industry: user.company?.industry || '',
      company_location: user.company?.location || '',
      company_website: user.company?.website || '',
      company_description: user.company?.description || '',
      verification_document_type: user.company?.verification_document_type || '',
      verification_document_number: user.company?.verification_document_number || '',
    })
    setAvatarPreview(user.avatar_url || '')
    setAvatarFile(null)
    setRemoveAvatar(false)
    setCompanyLogoPreview(user.company?.logo_url || '')
    setCompanyLogoFile(null)
    setRemoveCompanyLogo(false)
    setVerificationDocFile(null)
    setRemoveVerificationDoc(false)
    setDefaultCvFile(null)
    setRemoveDefaultCv(false)
  }, [user])

  useEffect(() => {
    return () => {
      if (avatarPreview.startsWith('blob:')) URL.revokeObjectURL(avatarPreview)
    }
  }, [avatarPreview])

  useEffect(() => {
    return () => {
      if (companyLogoPreview.startsWith('blob:')) URL.revokeObjectURL(companyLogoPreview)
    }
  }, [companyLogoPreview])

  const handleProfileChange = (event) => {
    const { name, value } = event.target
    setProfileForm((prev) => ({ ...prev, [name]: value }))
    setProfileFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    setProfileMessage('')
    setProfileError('')
  }

  const handleAvatarSelect = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (avatarPreview.startsWith('blob:')) URL.revokeObjectURL(avatarPreview)
    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
    setRemoveAvatar(false)
    setProfileMessage('')
    setProfileError('')
  }

  const handleRemoveAvatar = () => {
    if (avatarPreview.startsWith('blob:')) URL.revokeObjectURL(avatarPreview)
    setAvatarFile(null)
    setAvatarPreview('')
    setRemoveAvatar(true)
    if (avatarInputRef.current) avatarInputRef.current.value = ''
  }

  const handleCompanyLogoSelect = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (companyLogoPreview.startsWith('blob:')) URL.revokeObjectURL(companyLogoPreview)
    setCompanyLogoFile(file)
    setCompanyLogoPreview(URL.createObjectURL(file))
    setRemoveCompanyLogo(false)
    setProfileMessage('')
    setProfileError('')
  }

  const handleRemoveCompanyLogo = () => {
    if (companyLogoPreview.startsWith('blob:')) URL.revokeObjectURL(companyLogoPreview)
    setCompanyLogoFile(null)
    setCompanyLogoPreview('')
    setRemoveCompanyLogo(true)
    if (companyLogoInputRef.current) companyLogoInputRef.current.value = ''
  }

  const handleVerificationDocSelect = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setVerificationDocFile(file)
    setRemoveVerificationDoc(false)
    setProfileFieldErrors((prev) => ({ ...prev, verification_document: undefined }))
    setProfileMessage('')
    setProfileError('')
  }

  const handleRemoveVerificationDoc = () => {
    setVerificationDocFile(null)
    setRemoveVerificationDoc(true)
    if (verificationDocInputRef.current) verificationDocInputRef.current.value = ''
  }

  const handleOpenVerificationDoc = async () => {
    setOpeningVerificationDoc(true)
    setProfileError('')
    try {
      await authService.openVerificationDocument(
        user?.company?.verification_document_original_name || 'dokumen-verifikasi'
      )
    } catch {
      setProfileError('Gagal membuka dokumen verifikasi perusahaan.')
    } finally {
      setOpeningVerificationDoc(false)
    }
  }

  const handleDefaultCvSelect = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setDefaultCvFile(file)
    setRemoveDefaultCv(false)
    setProfileFieldErrors((prev) => ({ ...prev, default_cv: undefined }))
    setProfileMessage('')
    setProfileError('')
  }

  const handleRemoveDefaultCv = () => {
    setDefaultCvFile(null)
    setRemoveDefaultCv(true)
    if (defaultCvInputRef.current) defaultCvInputRef.current.value = ''
  }

  const handleOpenDefaultCv = async () => {
    setOpeningDefaultCv(true)
    setProfileError('')
    try {
      await authService.openDefaultCvPdf(user?.default_cv_original_name || 'cv-utama.pdf')
    } catch {
      setProfileError('Gagal membuka CV utama.')
    } finally {
      setOpeningDefaultCv(false)
    }
  }

  const handleProfileSubmit = async (event) => {
    event.preventDefault()
    setSavingProfile(true)
    setProfileMessage('')
    setProfileError('')
    setProfileFieldErrors({})

    const formData = new FormData()
    formData.append('name', profileForm.name)
    formData.append('phone', profileForm.phone)
    formData.append('city', profileForm.city)
    formData.append('bio', profileForm.bio)

    if (avatarFile) formData.append('avatar', avatarFile)
    else if (removeAvatar) formData.append('remove_avatar', '1')

    if (user?.role === 'pelamar') {
      if (defaultCvFile) formData.append('default_cv', defaultCvFile)
      else if (removeDefaultCv) formData.append('remove_default_cv', '1')
    }

    if (user?.role === 'perusahaan') {
      formData.append('company_name', profileForm.company_name)
      formData.append('company_industry', profileForm.company_industry)
      formData.append('company_location', profileForm.company_location)
      formData.append('company_website', profileForm.company_website)
      formData.append('company_description', profileForm.company_description)
      formData.append('verification_document_type', profileForm.verification_document_type)
      formData.append('verification_document_number', profileForm.verification_document_number)
      if (companyLogoFile) formData.append('company_logo', companyLogoFile)
      else if (removeCompanyLogo) formData.append('remove_company_logo', '1')
      if (verificationDocFile) formData.append('verification_document', verificationDocFile)
      else if (removeVerificationDoc) formData.append('remove_verification_document', '1')
    }

    try {
      const data = await authService.updateProfile(formData)
      setUser(data.user)
      setProfileMessage(data.message || 'Profil berhasil diperbarui.')
      return data.user
    } catch (error) {
      const res = error.response?.data
      setProfileFieldErrors(res?.errors || {})
      setProfileError(res?.message || 'Gagal memperbarui profil.')
      return null
    } finally {
      setSavingProfile(false)
    }
  }

  const openPasswordModal = () => {
    setPasswordForm({ current_password: '', password: '', password_confirmation: '' })
    setPasswordError('')
    setPasswordFieldErrors({})
    setPasswordMessage('')
    setPasswordModalOpen(true)
  }

  const closePasswordModal = () => {
    if (savingPassword) return
    setPasswordModalOpen(false)
    setPasswordForm({ current_password: '', password: '', password_confirmation: '' })
    setPasswordError('')
    setPasswordFieldErrors({})
  }

  const handlePasswordChange = (event) => {
    const { name, value } = event.target
    setPasswordForm((prev) => ({ ...prev, [name]: value }))
    setPasswordFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    setPasswordMessage('')
    setPasswordError('')
  }

  const handlePasswordSubmit = async (event) => {
    event.preventDefault()
    setSavingPassword(true)
    setPasswordMessage('')
    setPasswordError('')
    setPasswordFieldErrors({})

    try {
      const data = await authService.updatePassword(passwordForm)
      setPasswordMessage(data.message || 'Kata sandi berhasil diperbarui.')
      setPasswordForm({ current_password: '', password: '', password_confirmation: '' })
      setPasswordModalOpen(false)
    } catch (error) {
      const res = error.response?.data
      setPasswordFieldErrors(res?.errors || {})
      setPasswordError(res?.message || 'Gagal memperbarui kata sandi.')
    } finally {
      setSavingPassword(false)
    }
  }

  return {
    user,
    avatarInputRef,
    defaultCvInputRef,
    companyLogoInputRef,
    verificationDocInputRef,
    profileForm,
    avatarPreview,
    companyLogoPreview,
    verificationDocFile,
    removeVerificationDoc,
    openingVerificationDoc,
    defaultCvFile,
    removeDefaultCv,
    openingDefaultCv,
    savingProfile,
    profileMessage,
    profileError,
    profileFieldErrors,
    passwordForm,
    passwordModalOpen,
    savingPassword,
    passwordMessage,
    passwordError,
    passwordFieldErrors,
    openPasswordModal,
    closePasswordModal,
    handleProfileChange,
    handleAvatarSelect,
    handleRemoveAvatar,
    handleDefaultCvSelect,
    handleRemoveDefaultCv,
    handleOpenDefaultCv,
    handleCompanyLogoSelect,
    handleRemoveCompanyLogo,
    handleVerificationDocSelect,
    handleRemoveVerificationDoc,
    handleOpenVerificationDoc,
    handleProfileSubmit,
    handlePasswordChange,
    handlePasswordSubmit,
  }
}
