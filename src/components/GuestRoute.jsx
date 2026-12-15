import { Navigate } from 'react-router-dom'
import { getDefaultRouteByRole, useAuth } from '../context/AuthContext'

function GuestRoute({ children }) {
  const { user, isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-600 shadow-sm">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          Memeriksa sesi...
        </div>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to={getDefaultRouteByRole(user?.role)} replace />
  }

  return children
}

export default GuestRoute
