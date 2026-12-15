import { useEffect, useState } from 'react'
import { AlertTriangle, Search, Trash2, UserCheck, UserX, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getRoleLabel } from '@/context/AuthContext'
import { formatIndonesianDate } from '@/utils/jobFormatters'
import CreateAdminForm from './CreateAdminForm'

function AdminUsersTab({
  currentUserId,
  isSuperAdmin,
  users,
  search,
  roleFilter,
  activeFilter,
  busyId,
  onSearchChange,
  onRoleFilterChange,
  onActiveFilterChange,
  onCreateAdmin,
  onToggleActive,
  onDeleteUser,
}) {
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteReason, setDeleteReason] = useState('')

  const isDeletingTarget = Boolean(deleteTarget && busyId === deleteTarget.id)

  useEffect(() => {
    if (!deleteTarget) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isDeletingTarget) {
        setDeleteTarget(null)
        setDeleteReason('')
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [deleteTarget, isDeletingTarget])

  const openDeleteModal = (userItem) => {
    setDeleteTarget(userItem)
    setDeleteReason('')
  }

  const closeDeleteModal = () => {
    if (isDeletingTarget) return
    setDeleteTarget(null)
    setDeleteReason('')
  }

  const handleConfirmDelete = async (event) => {
    event.preventDefault()
    if (!deleteTarget) return
    const ok = await onDeleteUser(deleteTarget.id, deleteReason)
    if (ok) {
      setDeleteTarget(null)
      setDeleteReason('')
    }
  }

  return (
    <div>
      {isSuperAdmin ? (
        <CreateAdminForm busy={busyId === 'create-admin'} onCreateAdmin={onCreateAdmin} />
      ) : null}

      <section className="ui-card-compact p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div>
            <h2 className="font-display text-base font-semibold text-foreground">Manajemen Pengguna</h2>
            <p className="text-xs text-muted-foreground">
              {isSuperAdmin
                ? 'Sebagai Super Admin, Anda dapat membuat dan mengelola akun Admin, Perusahaan, serta Pelamar.'
                : 'Kelola akun Perusahaan dan Pelamar. Pengelolaan akun Admin hanya dapat dilakukan Super Admin.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari nama atau email..."
                className="ui-input-icon py-2 pl-9"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => onRoleFilterChange(e.target.value)}
              className="ui-input w-auto py-2"
            >
              <option value="">Semua Peran</option>
              <option value="pelamar">Pelamar</option>
              <option value="perusahaan">Perusahaan</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>

            <select
              value={activeFilter}
              onChange={(e) => onActiveFilterChange(e.target.value)}
              className="ui-input w-auto py-2"
            >
              <option value="">Semua Status</option>
              <option value="true">Aktif</option>
              <option value="false">Nonaktif</option>
            </select>
          </div>
        </div>

        <div className="mt-4 divide-y divide-border/70">
          {users.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Tidak ada pengguna pada filter ini.
            </p>
          ) : (
            users.map((item) => {
              const isSelf = item.id === currentUserId
              const canManage =
                !isSelf &&
                item.role !== 'super_admin' &&
                (isSuperAdmin || item.role !== 'admin')

              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-foreground">{item.name}</p>
                      <span className={item.role === 'super_admin' ? 'ui-badge-amber' : 'ui-badge-blue'}>
                        {getRoleLabel(item.role)}
                      </span>
                      {item.is_active ? (
                        <span className="ui-badge-emerald">Aktif</span>
                      ) : (
                        <span className="ui-badge-rose">Nonaktif</span>
                      )}
                      {isSelf ? <span className="ui-badge-slate">Akun Anda</span> : null}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.email} · {item.city || '-'} · Bergabung {formatIndonesianDate(item.created_at)}
                      {item.company ? ` · ${item.company.name}` : ''}
                    </p>
                  </div>

                  {canManage ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => onToggleActive(item.id)}
                        className={
                          item.is_active
                            ? 'ui-btn-secondary px-3 py-1.5 text-xs'
                            : 'ui-btn-primary px-3 py-1.5 text-xs'
                        }
                      >
                        {item.is_active ? (
                          <>
                            <UserX className="size-3.5 text-amber-600" />
                            Nonaktifkan
                          </>
                        ) : (
                          <>
                            <UserCheck className="size-3.5" />
                            Aktifkan
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => openDeleteModal(item)}
                        className="ui-btn-danger-soft py-1.5"
                      >
                        <Trash2 className="size-3.5" />
                        Hapus
                      </button>
                    </div>
                  ) : null}
                </div>
              )
            })
          )}
        </div>
      </section>

      {deleteTarget ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-user-modal-title"
        >
          <div
            className="fixed inset-0 bg-foreground/35 backdrop-blur-[2px]"
            onClick={closeDeleteModal}
          />

          <div className="relative z-10 w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-stripe-lg">
            <div className="flex items-start justify-between gap-3 border-b border-border/80 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                  <AlertTriangle className="size-4.5" />
                </div>
                <div>
                  <h2
                    id="delete-user-modal-title"
                    className="font-display text-lg font-semibold text-foreground"
                  >
                    Hapus Akun Pengguna
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Tindakan ini permanen dan mengirim email pemberitahuan ke pengguna.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={isDeletingTarget}
                onClick={closeDeleteModal}
                aria-label="Tutup jendela hapus akun"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-canvas-soft hover:text-foreground disabled:opacity-50"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmDelete} className="mt-4 flex flex-col gap-4">
              <div className="rounded-lg border border-border bg-canvas-soft p-3.5 text-xs">
                <p className="font-semibold text-foreground">{deleteTarget.name}</p>
                <p className="mt-0.5 text-muted-foreground">
                  {deleteTarget.email} · {getRoleLabel(deleteTarget.role)}
                </p>
              </div>

              <div>
                <label htmlFor="delete_reason" className="ui-label">
                  Alasan Penghapusan (Opsional)
                </label>
                <textarea
                  id="delete_reason"
                  rows={3}
                  maxLength={500}
                  value={deleteReason}
                  onChange={(event) => setDeleteReason(event.target.value)}
                  placeholder="Contoh: Pelanggaran ketentuan penggunaan portal atau permintaan penghapusan akun."
                  className="ui-input mt-1.5"
                />
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Jika diisi, alasan ini akan dicantumkan di dalam email pemberitahuan yang dikirim ke {deleteTarget.email}.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-border/80 pt-4">
                <Button variant="outline" disabled={isDeletingTarget} onClick={closeDeleteModal}>
                  Batal
                </Button>
                <Button type="submit" variant="destructive" disabled={isDeletingTarget}>
                  <Trash2 data-icon="inline-start" />
                  <span>{isDeletingTarget ? 'Menghapus...' : 'Hapus Akun'}</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default AdminUsersTab
