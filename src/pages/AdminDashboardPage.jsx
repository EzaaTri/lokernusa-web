import { Link } from 'react-router-dom'
import {
  Briefcase,
  Building2,
  CheckCircle2,
  FolderKanban,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react'
import AdminCategoriesTab from '../components/admin/AdminCategoriesTab'
import AdminCompaniesTab from '../components/admin/AdminCompaniesTab'
import AdminJobsTab from '../components/admin/AdminJobsTab'
import AdminOverviewTab from '../components/admin/AdminOverviewTab'
import AdminUsersTab from '../components/admin/AdminUsersTab'
import { useAdminDashboard } from '../hooks/useAdminDashboard'

const TABS = [
  { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'categories', label: 'Kategori', icon: FolderKanban },
  { id: 'companies', label: 'Perusahaan', icon: Building2 },
  { id: 'jobs', label: 'Lowongan', icon: Briefcase },
  { id: 'users', label: 'Pengguna', icon: Users },
]

function AdminDashboardPage() {
  const state = useAdminDashboard()

  return (
    <main className="page-container">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            {state.isSuperAdmin ? 'Dasbor Super Admin LokerNusa' : 'Dasbor Admin LokerNusa'}
          </span>
          <h1 className="page-title mt-3">Halo, {state.currentUser?.name}</h1>
          <p className="page-subtitle">
            Kelola kategori pekerjaan, verifikasi perusahaan, moderasi lowongan, dan akun pengguna.
          </p>
        </div>

        <Link to="/profil" className="ui-btn-secondary shadow-sm">
          <Settings className="h-4 w-4" />
          Pengaturan Profil
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const active = state.activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => state.handleTabChange(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {state.flashMessage ? (
        <div className="ui-alert-success mt-5">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {state.flashMessage}
          </span>
          <button type="button" onClick={() => state.setFlashMessage('')} className="text-xs font-semibold hover:underline">
            Tutup
          </button>
        </div>
      ) : null}

      {state.errorMessage ? <div className="ui-alert-error mt-5">{state.errorMessage}</div> : null}

      <div className="mt-6">
        {state.loading ? (
          <div className="h-64 animate-pulse rounded-3xl border border-slate-200 bg-white" />
        ) : state.activeTab === 'overview' ? (
          <AdminOverviewTab overview={state.overview} onNavigateTab={state.handleTabChange} />
        ) : state.activeTab === 'categories' ? (
          <AdminCategoriesTab
            categories={state.categories}
            search={state.categorySearch}
            busyId={state.busyId}
            onSearchChange={state.setCategorySearch}
            onCreate={state.createCategory}
            onUpdate={state.updateCategory}
            onDelete={state.deleteCategory}
          />
        ) : state.activeTab === 'companies' ? (
          <AdminCompaniesTab
            companies={state.companies}
            search={state.companySearch}
            verifiedFilter={state.companyVerifiedFilter}
            busyId={state.busyId}
            onSearchChange={state.setCompanySearch}
            onVerifiedFilterChange={state.setCompanyVerifiedFilter}
            onToggleVerify={state.toggleCompanyVerify}
          />
        ) : state.activeTab === 'jobs' ? (
          <AdminJobsTab
            jobs={state.jobs}
            search={state.jobSearch}
            statusFilter={state.jobStatusFilter}
            busyId={state.busyId}
            onSearchChange={state.setJobSearch}
            onStatusFilterChange={state.setJobStatusFilter}
            onUpdateStatus={state.updateJobStatus}
            onDeleteJob={state.deleteJob}
          />
        ) : (
          <AdminUsersTab
            currentUserId={state.currentUser?.id}
            isSuperAdmin={state.isSuperAdmin}
            users={state.users}
            search={state.userSearch}
            roleFilter={state.userRoleFilter}
            activeFilter={state.userActiveFilter}
            busyId={state.busyId}
            onSearchChange={state.setUserSearch}
            onRoleFilterChange={state.setUserRoleFilter}
            onActiveFilterChange={state.setUserActiveFilter}
            onCreateAdmin={state.createAdmin}
            onToggleActive={state.toggleUserActive}
            onDeleteUser={state.deleteUser}
          />
        )}
      </div>
    </main>
  )
}

export default AdminDashboardPage
