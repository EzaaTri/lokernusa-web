import {
  Bell,
  Briefcase,
  Building2,
  CheckCircle2,
  FolderKanban,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react'
import AdminCategoriesTab from '@/components/admin/AdminCategoriesTab'
import AdminCompaniesTab from '@/components/admin/AdminCompaniesTab'
import AdminJobsTab from '@/components/admin/AdminJobsTab'
import AdminOverviewTab from '@/components/admin/AdminOverviewTab'
import AdminUsersTab from '@/components/admin/AdminUsersTab'
import DashboardShell from '@/components/layout/DashboardShell'
import { Badge } from '@/components/ui/badge'
import { useAdminDashboard } from '@/hooks/useAdminDashboard'

const TABS = [
  { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'categories', label: 'Kategori', icon: FolderKanban },
  { id: 'companies', label: 'Perusahaan', icon: Building2 },
  { id: 'jobs', label: 'Lowongan', icon: Briefcase },
  { id: 'users', label: 'Pengguna', icon: Users },
]

const TAB_DESCRIPTIONS = {
  overview: 'Pantau ringkasan data LokerNusa dan aktivitas terbaru.',
  categories: 'Tambah, ubah, atau hapus kategori pekerjaan yang tampil di LokerNusa.',
  companies: 'Verifikasi profil perusahaan agar mendapat tanda terverifikasi.',
  jobs: 'Tinjau lowongan yang tayang, ubah status, atau hapus lowongan yang melanggar aturan.',
  users: 'Kelola akun pelamar, perusahaan, dan akses admin.',
}

function AdminDashboardPage() {
  const state = useAdminDashboard()
  const activeTabMeta = TABS.find((item) => item.id === state.activeTab) || TABS[0]

  const navItems = TABS.map((tab) => ({
    id: tab.id,
    label: tab.label,
    icon: tab.icon,
    active: state.activeTab === tab.id,
    onClick: () => state.handleTabChange(tab.id),
  }))

  const secondaryItems = [
    { id: 'profile', label: 'Pengaturan Profil', icon: Settings, to: '/profil' },
    { id: 'notifications', label: 'Notifikasi', icon: Bell, to: '/notifikasi' },
  ]

  return (
    <DashboardShell
      areaLabel={state.isSuperAdmin ? 'Super Admin' : 'Area Admin'}
      title={activeTabMeta.label}
      subtitle={TAB_DESCRIPTIONS[state.activeTab]}
      navItems={navItems}
      secondaryItems={secondaryItems}
      headerActions={
        <Badge variant="indigo" className="hidden gap-1.5 sm:inline-flex">
          <ShieldCheck className="size-3.5" />
          <span>{state.isSuperAdmin ? 'Super Admin' : 'Admin'}</span>
        </Badge>
      }
    >
      <div className="flex flex-col gap-5">
        {state.flashMessage ? (
          <div className="ui-alert-success">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0" />
              {state.flashMessage}
            </span>
            <button
              type="button"
              onClick={() => state.setFlashMessage('')}
              className="cursor-pointer text-xs font-semibold hover:underline"
            >
              Tutup
            </button>
          </div>
        ) : null}

        {state.errorMessage ? <div className="ui-alert-error">{state.errorMessage}</div> : null}

        {state.loading ? (
          <div className="h-64 animate-pulse rounded-xl border border-border bg-card" />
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
            onOpenDocument={state.openCompanyDocument}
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
    </DashboardShell>
  )
}

export default AdminDashboardPage
