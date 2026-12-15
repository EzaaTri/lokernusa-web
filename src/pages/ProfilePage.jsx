import { useEffect, useRef, useState } from 'react'
import { Building2, Camera, CheckCircle2, ImagePlus, KeyRound, Save, Trash2, User } from 'lucide-react'
import { getRoleLabel, useAuth } from '../context/AuthContext'
import { authService } from '../services/authService'
import { getCompanyInitials } from '../utils/jobFormatters'

function ProfilePage() {
  const { user, setUser } = useAuth()
  const fileInputRef = useRef(null)
  const companyLogoInputRef = useRef(null)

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
  })
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState('')
  const [removeAvatar, setRemoveAvatar] = useState(false)

  const [companyLogoFile, setCompanyLogoFile] = useState(null)
  const [companyLogoPreview, setCompanyLogoPreview] = useState('')
  const [removeCompanyLogo, setRemoveCompanyLogo] = useState(false)

  const [savingProfile, setSavingProfile] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')
  const [profileError, setProfileError] = useState('')
  const [profileFieldErrors, setProfileFieldErrors] = useState({})

  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    password: '',
    password_confirmation: '',
  })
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
    })
    setAvatarPreview(user.avatar_url || '')
    setAvatarFile(null)
    setRemoveAvatar(false)

    setCompanyLogoPreview(user.company?.logo_url || '')
    setCompanyLogoFile(null)
    setRemoveCompanyLogo(false)
  }, [user])

  useEffect(() => {
    return () => {
      if (avatarPreview && avatarPreview.startsWith('blob:')) {
        URL.revokeObjectURL(avatarPreview)
      }
    }
  }, [avatarPreview])

  useEffect(() => {
    return () => {
      if (companyLogoPreview && companyLogoPreview.startsWith('blob:')) {
        URL.revokeObjectURL(companyLogoPreview)
      }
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

    if (avatarPreview && avatarPreview.startsWith('blob:')) {
      URL.revokeObjectURL(avatarPreview)
    }

    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
    setRemoveAvatar(false)
    setProfileMessage('')
    setProfileError('')
  }

  const handleRemoveAvatar = () => {
    if (avatarPreview && avatarPreview.startsWith('blob:')) {
      URL.revokeObjectURL(avatarPreview)
    }
    setAvatarFile(null)
    setAvatarPreview('')
    setRemoveAvatar(true)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleCompanyLogoSelect = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (companyLogoPreview && companyLogoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(companyLogoPreview)
    }

    setCompanyLogoFile(file)
    setCompanyLogoPreview(URL.createObjectURL(file))
    setRemoveCompanyLogo(false)
    setProfileMessage('')
    setProfileError('')
  }

  const handleRemoveCompanyLogo = () => {
    if (companyLogoPreview && companyLogoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(companyLogoPreview)
    }
    setCompanyLogoFile(null)
    setCompanyLogoPreview('')
    setRemoveCompanyLogo(true)
    if (companyLogoInputRef.current) {
      companyLogoInputRef.current.value = ''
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

    if (avatarFile) {
      formData.append('avatar', avatarFile)
    } else if (removeAvatar) {
      formData.append('remove_avatar', '1')
    }

    if (user?.role === 'perusahaan') {
      formData.append('company_name', profileForm.company_name)
      formData.append('company_industry', profileForm.company_industry)
      formData.append('company_location', profileForm.company_location)
      formData.append('company_website', profileForm.company_website)
      formData.append('company_description', profileForm.company_description)

      if (companyLogoFile) {
        formData.append('company_logo', companyLogoFile)
      } else if (removeCompanyLogo) {
        formData.append('remove_company_logo', '1')
      }
    }

    try {
      const data = await authService.updateProfile(formData)
      setUser(data.user)
      setProfileMessage(data.message || 'Profil berhasil diperbarui.')
    } catch (error) {
      const responseData = error.response?.data
      setProfileFieldErrors(responseData?.errors || {})
      setProfileError(responseData?.message || 'Gagal memperbarui profil.')
    } finally {
      setSavingProfile(false)
    }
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
      setPasswordForm({
        current_password: '',
        password: '',
        password_confirmation: '',
      })
    } catch (error) {
      const responseData = error.response?.data
      setPasswordFieldErrors(responseData?.errors || {})
      setPasswordError(responseData?.message || 'Gagal memperbarui kata sandi.')
    } finally {
      setSavingPassword(false)
    }
  }

  const initials = user?.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('')
    : 'LN'

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Pengaturan Profil
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Kelola informasi akun, foto profil, logo perusahaan, dan keamanan kata sandi Anda.
        </p>
      </div>

      <form onSubmit={handleProfileSubmit} className="space-y-6">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-5 border-b border-slate-100 pb-6">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt={user?.name}
                className="h-20 w-20 rounded-2xl border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white">
                {initials}
              </div>
            )}

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold text-slate-900">{user?.name}</h2>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                  {getRoleLabel(user?.role)}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-slate-500">{user?.email}</p>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleAvatarSelect}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <Camera className="h-3.5 w-3.5" />
                  Ubah Foto Profil
                </button>
                {avatarPreview ? (
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Hapus Foto
                  </button>
                ) : null}
                <span className="text-xs text-slate-400">JPG, PNG, atau WEBP maksimal 2 MB</span>
              </div>
              {profileFieldErrors.avatar ? (
                <p className="mt-1.5 text-xs text-rose-600">{profileFieldErrors.avatar[0]}</p>
              ) : null}
            </div>
          </div>

          {profileMessage ? (
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{profileMessage}</span>
            </div>
          ) : null}

          {profileError ? (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {profileError}
            </div>
          ) : null}

          <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-900">
            <User className="h-4 w-4 text-blue-600" />
            <span>Biodata Akun</span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                Nama Lengkap
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={profileForm.name}
                onChange={handleProfileChange}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
              {profileFieldErrors.name ? (
                <p className="mt-1 text-xs text-rose-600">{profileFieldErrors.name[0]}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                disabled
                value={user?.email || ''}
                className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                Nomor Telepon
              </label>
              <input
                id="phone"
                name="phone"
                type="text"
                value={profileForm.phone}
                onChange={handleProfileChange}
                placeholder="0812xxxxxxxx"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
              {profileFieldErrors.phone ? (
                <p className="mt-1 text-xs text-rose-600">{profileFieldErrors.phone[0]}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="city" className="block text-sm font-medium text-slate-700">
                Domisili
              </label>
              <input
                id="city"
                name="city"
                type="text"
                value={profileForm.city}
                onChange={handleProfileChange}
                placeholder="Contoh: Bandung"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
              {profileFieldErrors.city ? (
                <p className="mt-1 text-xs text-rose-600">{profileFieldErrors.city[0]}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="bio" className="block text-sm font-medium text-slate-700">
              Bio Singkat
            </label>
            <textarea
              id="bio"
              name="bio"
              rows={3}
              value={profileForm.bio}
              onChange={handleProfileChange}
              placeholder="Ceritakan secara singkat latar belakang, keahlian, atau minat karier Anda."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
            {profileFieldErrors.bio ? (
              <p className="mt-1 text-xs text-rose-600">{profileFieldErrors.bio[0]}</p>
            ) : null}
          </div>

          {user?.role === 'perusahaan' ? (
            <div className="mt-8 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Building2 className="h-4 w-4 text-blue-600" />
                <span>Informasi Perusahaan</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                {companyLogoPreview ? (
                  <img
                    src={companyLogoPreview}
                    alt={profileForm.company_name || 'Logo Perusahaan'}
                    className="h-16 w-16 rounded-xl border border-slate-200 bg-white object-contain p-1.5"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-100 text-base font-bold text-blue-700">
                    {getCompanyInitials(profileForm.company_name || user?.name)}
                  </div>
                )}

                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">Logo Perusahaan</p>
                  <p className="text-xs text-slate-500">
                    Logo akan ditampilkan pada kartu dan halaman detail lowongan pekerjaan Anda.
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <input
                      ref={companyLogoInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleCompanyLogoSelect}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => companyLogoInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                      <ImagePlus className="h-3.5 w-3.5" />
                      Unggah Logo
                    </button>
                    {companyLogoPreview ? (
                      <button
                        type="button"
                        onClick={handleRemoveCompanyLogo}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus Logo
                      </button>
                    ) : null}
                  </div>
                  {profileFieldErrors.company_logo ? (
                    <p className="mt-1.5 text-xs text-rose-600">
                      {profileFieldErrors.company_logo[0]}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="company_name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Nama Perusahaan
                  </label>
                  <input
                    id="company_name"
                    name="company_name"
                    type="text"
                    required
                    value={profileForm.company_name}
                    onChange={handleProfileChange}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                  />
                  {profileFieldErrors.company_name ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {profileFieldErrors.company_name[0]}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="company_industry"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Industri
                  </label>
                  <input
                    id="company_industry"
                    name="company_industry"
                    type="text"
                    value={profileForm.company_industry}
                    onChange={handleProfileChange}
                    placeholder="Contoh: Teknologi Informasi"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company_location"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Lokasi Kantor
                  </label>
                  <input
                    id="company_location"
                    name="company_location"
                    type="text"
                    value={profileForm.company_location}
                    onChange={handleProfileChange}
                    placeholder="Contoh: Jakarta Selatan"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company_website"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Situs Web
                  </label>
                  <input
                    id="company_website"
                    name="company_website"
                    type="url"
                    value={profileForm.company_website}
                    onChange={handleProfileChange}
                    placeholder="https://perusahaan.id"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                  />
                  {profileFieldErrors.company_website ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {profileFieldErrors.company_website[0]}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="company_description"
                  className="block text-sm font-medium text-slate-700"
                >
                  Deskripsi Perusahaan
                </label>
                <textarea
                  id="company_description"
                  name="company_description"
                  rows={3}
                  value={profileForm.company_description}
                  onChange={handleProfileChange}
                  placeholder="Jelaskan profil singkat perusahaan Anda."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                />
              </div>
            </div>
          ) : null}

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {savingProfile ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </section>
      </form>

      <form onSubmit={handlePasswordSubmit} className="mt-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <KeyRound className="h-4 w-4 text-blue-600" />
            <h2>Ubah Kata Sandi</h2>
          </div>

          {passwordMessage ? (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{passwordMessage}</span>
            </div>
          ) : null}

          {passwordError ? (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {passwordError}
            </div>
          ) : null}

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="current_password"
                className="block text-sm font-medium text-slate-700"
              >
                Kata Sandi Saat Ini
              </label>
              <input
                id="current_password"
                name="current_password"
                type="password"
                required
                value={passwordForm.current_password}
                onChange={handlePasswordChange}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
              {passwordFieldErrors.current_password ? (
                <p className="mt-1 text-xs text-rose-600">
                  {passwordFieldErrors.current_password[0]}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="new_password" className="block text-sm font-medium text-slate-700">
                Kata Sandi Baru
              </label>
              <input
                id="new_password"
                name="password"
                type="password"
                required
                minLength={8}
                value={passwordForm.password}
                onChange={handlePasswordChange}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
              {passwordFieldErrors.password ? (
                <p className="mt-1 text-xs text-rose-600">{passwordFieldErrors.password[0]}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="new_password_confirmation"
                className="block text-sm font-medium text-slate-700"
              >
                Konfirmasi Kata Sandi
              </label>
              <input
                id="new_password_confirmation"
                name="password_confirmation"
                type="password"
                required
                minLength={8}
                value={passwordForm.password_confirmation}
                onChange={handlePasswordChange}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={savingPassword}
              className="rounded-xl border border-slate-200 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
            >
              {savingPassword ? 'Memperbarui...' : 'Perbarui Kata Sandi'}
            </button>
          </div>
        </section>
      </form>
    </main>
  )
}

export default ProfilePage
