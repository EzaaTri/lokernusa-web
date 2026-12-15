import { Camera, Trash2 } from 'lucide-react'
import { getRoleLabel } from '../../context/AuthContext'

function ProfileAvatarSection({
  user,
  avatarPreview,
  avatarInputRef,
  avatarError,
  onSelectAvatar,
  onRemoveAvatar,
}) {
  const initials = user?.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('')
    : 'LN'

  return (
    <div className="flex flex-wrap items-center gap-5 border-b border-border/80 pb-6">
      {avatarPreview ? (
        <img
          src={avatarPreview}
          alt={user?.name}
          className="size-20 rounded-xl border border-border object-cover"
        />
      ) : (
        <div className="flex size-20 items-center justify-center rounded-xl bg-primary text-2xl font-bold text-primary-foreground">
          {initials}
        </div>
      )}

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-lg font-semibold text-foreground">{user?.name}</h2>
          <span className="rounded-full border border-primary/15 bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary-deep">
            {getRoleLabel(user?.role)}
          </span>
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">{user?.email}</p>

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <input
            ref={avatarInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={onSelectAvatar}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => avatarInputRef.current?.click()}
            className="ui-btn-secondary px-3.5 py-2 text-xs"
          >
            <Camera className="h-3.5 w-3.5" />
            Ubah Foto Profil
          </button>
          {avatarPreview ? (
            <button type="button" onClick={onRemoveAvatar} className="ui-btn-danger-soft">
              <Trash2 className="h-3.5 w-3.5" />
              Hapus Foto
            </button>
          ) : null}
          <span className="text-xs text-slate-400">JPG, PNG, atau WEBP maksimal 2 MB</span>
        </div>

        {avatarError ? <p className="ui-field-error mt-1.5">{avatarError}</p> : null}
      </div>
    </div>
  )
}

export default ProfileAvatarSection
