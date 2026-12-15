import { useState } from 'react'
import { Search, Trash2, UserCheck, UserX } from 'lucide-react'
import { getRoleLabel } from '../../context/AuthContext'
import { formatIndonesianDate } from '../../utils/jobFormatters'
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
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  return (
    <div>
      {isSuperAdmin ? (
        <CreateAdminForm busy={busyId === 'create-admin'} onCreateAdmin={onCreateAdmin} />
      ) : null}

      <section className="ui-card-compact p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Manajemen Pengguna</h2>
            <p className="text-xs text-slate-500">
              {isSuperAdmin
                ? 'Sebagai Super Admin, Anda dapat membuat dan mengelola akun Admin, Perusahaan, serta Pelamar.'
                : 'Kelola akun Perusahaan dan Pelamar. Pengelolaan akun Admin hanya dapat dilakukan Super Admin.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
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

        <div className="mt-4 divide-y divide-slate-100">
          {users.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">Tidak ada pengguna pada filter ini.</p>
          ) : (
            users.map((item) => {
              const isSelf = item.id === currentUserId
              const canManage =
                !isSelf &&
                item.role !== 'super_admin' &&
                (isSuperAdmin || item.role !== 'admin')

              return (
                <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-slate-900">{item.name}</p>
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
                    <p className="mt-1 text-xs text-slate-500">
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
                            <UserX className="h-3.5 w-3.5 text-amber-600" />
                            Nonaktifkan
                          </>
                        ) : (
                          <>
                            <UserCheck className="h-3.5 w-3.5" />
                            Aktifkan
                          </>
                        )}
                      </button>

                      {confirmDeleteId === item.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={async () => {
                              await onDeleteUser(item.id)
                              setConfirmDeleteId(null)
                            }}
                            className="ui-btn-danger"
                          >
                            Ya, Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="ui-btn-secondary px-2.5 py-1.5 text-xs"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="ui-btn-danger-soft py-1.5"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Hapus
                        </button>
                      )}
                    </div>
                  ) : null}
                </div>
              )
            })
          )}
        </div>
      </section>
    </div>
  )
}

export default AdminUsersTab
