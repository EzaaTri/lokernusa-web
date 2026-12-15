import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import GuestRoute from './components/GuestRoute'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import HomePage from './pages/HomePage'

const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'))
const CompaniesPage = lazy(() => import('./pages/CompaniesPage'))
const CompanyApplicantsPage = lazy(() => import('./pages/CompanyApplicantsPage'))
const CompanyDashboardPage = lazy(() => import('./pages/CompanyDashboardPage'))
const CompanyJobFormPage = lazy(() => import('./pages/CompanyJobFormPage'))
const CompanyPublicProfilePage = lazy(() => import('./pages/CompanyPublicProfilePage'))
const CompleteProfilePage = lazy(() => import('./pages/CompleteProfilePage'))
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'))
const JobApplyPage = lazy(() => import('./pages/JobApplyPage'))
const JobDetailPage = lazy(() => import('./pages/JobDetailPage'))
const JobsPage = lazy(() => import('./pages/JobsPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const MyApplicationsPage = lazy(() => import('./pages/MyApplicationsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage'))
const SavedJobsPage = lazy(() => import('./pages/SavedJobsPage'))
const VerifyOtpPage = lazy(() => import('./pages/VerifyOtpPage'))

function PageFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="h-44 animate-pulse rounded-3xl border border-slate-200 bg-white" />
    </div>
  )
}

function isDashboardPathname(pathname) {
  return (
    pathname === '/admin/dasbor' ||
    pathname === '/perusahaan/dasbor' ||
    pathname === '/perusahaan/pelamar' ||
    pathname.startsWith('/perusahaan/lowongan/')
  )
}

function AppShell() {
  const { pathname } = useLocation()
  const hidePublicChrome = isDashboardPathname(pathname)

  const routesElement = (
    <Suspense fallback={<PageFallback />}>
      <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lowongan" element={<JobsPage />} />
          <Route path="/perusahaan" element={<CompaniesPage />} />
          <Route path="/perusahaan/:slug" element={<CompanyPublicProfilePage />} />
          <Route path="/lowongan/:slug" element={<JobDetailPage />} />
          <Route
            path="/lowongan/:slug/lamar"
            element={
              <ProtectedRoute allowedRoles={['pelamar']}>
                <JobApplyPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/masuk"
            element={
              <GuestRoute>
                <LoginPage />
              </GuestRoute>
            }
          />
          <Route
            path="/daftar"
            element={
              <GuestRoute>
                <RegisterPage />
              </GuestRoute>
            }
          />
          <Route
            path="/verifikasi-otp"
            element={
              <GuestRoute>
                <VerifyOtpPage />
              </GuestRoute>
            }
          />
          <Route
            path="/lupa-password"
            element={
              <GuestRoute>
                <ForgotPasswordPage />
              </GuestRoute>
            }
          />
          <Route
            path="/reset-password"
            element={
              <GuestRoute>
                <ResetPasswordPage />
              </GuestRoute>
            }
          />
          <Route
            path="/profil"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/lengkapi-profil"
            element={
              <ProtectedRoute allowedRoles={['pelamar', 'perusahaan']}>
                <CompleteProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifikasi"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/lamaran-saya"
            element={
              <ProtectedRoute allowedRoles={['pelamar']}>
                <MyApplicationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/lowongan-tersimpan"
            element={
              <ProtectedRoute allowedRoles={['pelamar']}>
                <SavedJobsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/perusahaan/dasbor"
            element={
              <ProtectedRoute allowedRoles={['perusahaan']}>
                <CompanyDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/perusahaan/lowongan/buat"
            element={
              <ProtectedRoute allowedRoles={['perusahaan']}>
                <CompanyJobFormPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/perusahaan/lowongan/:id/edit"
            element={
              <ProtectedRoute allowedRoles={['perusahaan']}>
                <CompanyJobFormPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/perusahaan/pelamar"
            element={
              <ProtectedRoute allowedRoles={['perusahaan']}>
                <CompanyApplicantsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dasbor"
            element={
              <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )

  if (hidePublicChrome) {
    return routesElement
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <div className="flex-1">{routesElement}</div>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppShell />
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App
