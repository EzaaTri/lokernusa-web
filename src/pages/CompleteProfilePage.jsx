import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'
import CompanyProfileFields from '@/components/profile/CompanyProfileFields'
import DefaultCvSection from '@/components/profile/DefaultCvSection'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getDefaultRouteByRole } from '@/context/AuthContext'
import { useProfileForm } from '@/hooks/useProfileForm'

function CompleteProfilePage() {
  const state = useProfileForm()
  const location = useLocation()
  const navigate = useNavigate()
  const { user, profileForm, profileFieldErrors } = state

  const isCompany = user?.role === 'perusahaan'
  const returnTo = location.state?.returnTo || getDefaultRouteByRole(user?.role)

  const handleSkip = () => {
    navigate(getDefaultRouteByRole(user?.role), { replace: true })
  }

  const handleSubmitAndContinue = async (event) => {
    const updatedUser = await state.handleProfileSubmit(event)
    if (!updatedUser) return

    if (isCompany) {
      navigate('/perusahaan/dasbor', {
        replace: true,
        state: {
          flashMessage: updatedUser.profile_status?.is_verified
            ? 'Profil perusahaan berhasil disimpan.'
            : 'Profil dan dokumen perusahaan berhasil disimpan. Tim Admin akan meninjau verifikasi akun Anda.',
        },
      })
      return
    }

    navigate(returnTo, { replace: true })
  }

  return (
    <main className="page-container-form">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Badge variant="indigo" className="w-fit gap-1.5 px-3 py-1">
            <Sparkles className="size-3.5" />
            <span>Langkah Terakhir Pendaftaran</span>
          </Badge>
          <h1 className="page-title">
            {isCompany ? 'Lengkapi Profil & Dokumen Perusahaan' : 'Lengkapi Profil Pelamar Anda'}
          </h1>
          <p className="page-subtitle">
            {isCompany
              ? 'Isi data perusahaan beserta surat legalitas untuk verifikasi Admin. Anda dapat melewati langkah ini dulu, namun verifikasi wajib selesai sebelum memasang lowongan.'
              : 'Lengkapi kontak, domisili, dan bio singkat Anda. Anda boleh melewati langkah ini sekarang, namun data ini wajib diisi sebelum melamar pekerjaan.'}
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={handleSkip}>
          Lewati untuk Sekarang
        </Button>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-soft/50 px-4 py-3.5 text-xs text-body-ink">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="leading-relaxed">
          {isCompany
            ? 'Dokumen legalitas seperti NIB, SIUP, Akta Pendirian, atau Surat Domisili disimpan secara privat dan hanya dapat dibuka oleh akun Anda dan Administrator LokerNusa untuk keperluan verifikasi.'
            : 'Data profil Anda membantu perusahaan mengenal latar belakang Anda lebih cepat saat meninjau lamaran.'}
        </p>
      </div>

      <form onSubmit={handleSubmitAndContinue} className="ui-card flex flex-col gap-6">
        {state.profileError ? <div className="ui-alert-error">{state.profileError}</div> : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="onboard_name" className="ui-label">
              {isCompany ? 'Nama Penanggung Jawab (HRD)' : 'Nama Lengkap'}
            </label>
            <input
              id="onboard_name"
              name="name"
              type="text"
              required
              value={profileForm.name}
              onChange={state.handleProfileChange}
              className="ui-input mt-1.5"
            />
            {profileFieldErrors.name ? <p className="ui-field-error">{profileFieldErrors.name[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="onboard_phone" className="ui-label">
              Nomor Telepon / WhatsApp
            </label>
            <input
              id="onboard_phone"
              name="phone"
              type="text"
              required
              value={profileForm.phone}
              onChange={state.handleProfileChange}
              placeholder="Contoh: 0812xxxxxxxx"
              className="ui-input mt-1.5"
            />
            {profileFieldErrors.phone ? <p className="ui-field-error">{profileFieldErrors.phone[0]}</p> : null}
          </div>

          {!isCompany ? (
            <>
              <div className="sm:col-span-2">
                <label htmlFor="onboard_city" className="ui-label">
                  Domisili Saat Ini
                </label>
                <input
                  id="onboard_city"
                  name="city"
                  type="text"
                  required
                  value={profileForm.city}
                  onChange={state.handleProfileChange}
                  placeholder="Contoh: Jakarta Selatan, Bandung, Surabaya"
                  className="ui-input mt-1.5"
                />
                {profileFieldErrors.city ? <p className="ui-field-error">{profileFieldErrors.city[0]}</p> : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="onboard_bio" className="ui-label">
                  Ringkasan Profil / Keahlian Singkat
                </label>
                <textarea
                  id="onboard_bio"
                  name="bio"
                  rows={4}
                  required
                  value={profileForm.bio}
                  onChange={state.handleProfileChange}
                  placeholder="Ceritakan singkat pendidikan, pengalaman kerja, atau keahlian utama Anda."
                  className="ui-input mt-1.5"
                />
                {profileFieldErrors.bio ? <p className="ui-field-error">{profileFieldErrors.bio[0]}</p> : null}
              </div>
            </>
          ) : null}
        </div>

        {!isCompany ? (
          <DefaultCvSection
            user={user}
            defaultCvFile={state.defaultCvFile}
            removeDefaultCv={state.removeDefaultCv}
            defaultCvInputRef={state.defaultCvInputRef}
            openingCv={state.openingDefaultCv}
            cvError={profileFieldErrors.default_cv?.[0]}
            onSelectCv={state.handleDefaultCvSelect}
            onRemoveCv={state.handleRemoveDefaultCv}
            onOpenCv={state.handleOpenDefaultCv}
          />
        ) : (
          <CompanyProfileFields
            user={user}
            form={profileForm}
            fieldErrors={profileFieldErrors}
            companyLogoPreview={state.companyLogoPreview}
            companyLogoInputRef={state.companyLogoInputRef}
            verificationDocFile={state.verificationDocFile}
            removeVerificationDoc={state.removeVerificationDoc}
            verificationDocInputRef={state.verificationDocInputRef}
            openingVerificationDoc={state.openingVerificationDoc}
            requireDetails
            onChange={state.handleProfileChange}
            onSelectLogo={state.handleCompanyLogoSelect}
            onRemoveLogo={state.handleRemoveCompanyLogo}
            onSelectVerificationDoc={state.handleVerificationDocSelect}
            onRemoveVerificationDoc={state.handleRemoveVerificationDoc}
            onOpenVerificationDoc={state.handleOpenVerificationDoc}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-5">
          <Button variant="ghost" onClick={handleSkip}>
            Lewati untuk Sekarang
          </Button>
          <Button type="submit" disabled={state.savingProfile}>
            <CheckCircle2 data-icon="inline-start" />
            <span>{state.savingProfile ? 'Menyimpan...' : 'Simpan dan Lanjutkan'}</span>
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </form>
    </main>
  )
}

export default CompleteProfilePage
