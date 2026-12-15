import { Navigate, useLocation } from 'react-router-dom'
import { getDefaultRouteByRole, useAuth } from '../context/AuthContext'

function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 rounded-full border border-border bg-card px-5 py-3 text-sm text-body-ink shadow-stripe-sm">
          <span className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          Memuat sesi pengguna...
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/masuk" state={{ from: location }} replace />
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to={getDefaultRouteByRole(user?.role)} replace />
  }

  return children
}

export default ProtectedRoute
