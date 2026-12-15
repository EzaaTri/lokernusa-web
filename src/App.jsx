import { Navigate, Route, Routes } from 'react-router-dom'
import GuestRoute from './components/GuestRoute'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import AdminDashboardPage from './pages/AdminDashboardPage'
import CompanyApplicantsPage from './pages/CompanyApplicantsPage'
import CompanyDashboardPage from './pages/CompanyDashboardPage'
import CompanyJobFormPage from './pages/CompanyJobFormPage'
import CompanyPublicProfilePage from './pages/CompanyPublicProfilePage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import HomePage from './pages/HomePage'
import JobApplyPage from './pages/JobApplyPage'
import JobDetailPage from './pages/JobDetailPage'
import JobsPage from './pages/JobsPage'
import LoginPage from './pages/LoginPage'
import MyApplicationsPage from './pages/MyApplicationsPage'
import NotificationsPage from './pages/NotificationsPage'
import ProfilePage from './pages/ProfilePage'
import RegisterPage from './pages/RegisterPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import SavedJobsPage from './pages/SavedJobsPage'
import VerifyOtpPage from './pages/VerifyOtpPage'

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lowongan" element={<JobsPage />} />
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </div>
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App
