import { CheckCircle2, Save, User } from 'lucide-react'
import CompanyProfileFields from '../components/profile/CompanyProfileFields'
import DefaultCvSection from '../components/profile/DefaultCvSection'
import PasswordFormCard from '../components/profile/PasswordFormCard'
import ProfileAvatarSection from '../components/profile/ProfileAvatarSection'
import { useProfileForm } from '../hooks/useProfileForm'

function ProfilePage() {
  const state = useProfileForm()
  const { user, profileForm, profileFieldErrors } = state

  return (
    <main className="page-container-form">
      <div className="mb-8">
        <h1 className="page-title">Pengaturan Profil</h1>
        <p className="page-subtitle">
          Kelola informasi akun, foto profil, logo perusahaan, dan keamanan kata sandi Anda.
        </p>
      </div>

      <form onSubmit={state.handleProfileSubmit} className="space-y-6">
        <section className="ui-card">
          <ProfileAvatarSection
            user={user}
            avatarPreview={state.avatarPreview}
            avatarInputRef={state.avatarInputRef}
            avatarError={profileFieldErrors.avatar?.[0]}
            onSelectAvatar={state.handleAvatarSelect}
            onRemoveAvatar={state.handleRemoveAvatar}
          />

          {state.profileMessage ? (
            <div className="ui-alert-success mt-5">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {state.profileMessage}
              </span>
            </div>
          ) : null}

          {state.profileError ? <div className="ui-alert-error mt-5">{state.profileError}</div> : null}

          <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-foreground">
            <User className="size-4 text-primary" />
            <span>Biodata Akun</span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="ui-label">Nama Lengkap</label>
              <input
                id="name"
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
              <label htmlFor="email" className="ui-label">Email</label>
              <input id="email" type="email" disabled value={user?.email || ''} className="ui-input-disabled mt-1.5" />
            </div>

            <div>
              <label htmlFor="phone" className="ui-label">Nomor Telepon</label>
              <input
                id="phone"
                name="phone"
                type="text"
                value={profileForm.phone}
                onChange={state.handleProfileChange}
                placeholder="0812xxxxxxxx"
                className="ui-input mt-1.5"
              />
              {profileFieldErrors.phone ? <p className="ui-field-error">{profileFieldErrors.phone[0]}</p> : null}
            </div>

            <div>
              <label htmlFor="city" className="ui-label">Domisili</label>
              <input
                id="city"
                name="city"
                type="text"
                value={profileForm.city}
                onChange={state.handleProfileChange}
                placeholder="Contoh: Bandung"
                className="ui-input mt-1.5"
              />
              {profileFieldErrors.city ? <p className="ui-field-error">{profileFieldErrors.city[0]}</p> : null}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="bio" className="ui-label">Bio Singkat</label>
            <textarea
              id="bio"
              name="bio"
              rows={3}
              value={profileForm.bio}
              onChange={state.handleProfileChange}
              placeholder="Ceritakan secara singkat latar belakang, keahlian, atau minat karier Anda."
              className="ui-input mt-1.5"
            />
            {profileFieldErrors.bio ? <p className="ui-field-error">{profileFieldErrors.bio[0]}</p> : null}
          </div>

          {user?.role === 'pelamar' ? (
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
          ) : null}

          {user?.role === 'perusahaan' ? (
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
              onChange={state.handleProfileChange}
              onSelectLogo={state.handleCompanyLogoSelect}
              onRemoveLogo={state.handleRemoveCompanyLogo}
              onSelectVerificationDoc={state.handleVerificationDocSelect}
              onRemoveVerificationDoc={state.handleRemoveVerificationDoc}
              onOpenVerificationDoc={state.handleOpenVerificationDoc}
            />
          ) : null}

          <div className="mt-6 flex justify-end">
            <button type="submit" disabled={state.savingProfile} className="ui-btn-primary px-5">
              <Save className="h-4 w-4" />
              {state.savingProfile ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </section>
      </form>

      <PasswordFormCard
        open={state.passwordModalOpen}
        form={state.passwordForm}
        saving={state.savingPassword}
        message={state.passwordMessage}
        error={state.passwordError}
        fieldErrors={state.passwordFieldErrors}
        onOpen={state.openPasswordModal}
        onClose={state.closePasswordModal}
        onChange={state.handlePasswordChange}
        onSubmit={state.handlePasswordSubmit}
      />
    </main>
  )
}

export default ProfilePage
