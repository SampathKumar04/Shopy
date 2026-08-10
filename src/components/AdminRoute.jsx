import { Navigate, Outlet } from 'react-router-dom'

const AdminRoute = () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  const isAdmin = localStorage.getItem('userRole') === 'admin'

  if (!isLoggedIn) return <Navigate to="/login" replace />
  return isAdmin ? <Outlet /> : <Navigate to="/dashboard" replace />
}

export default AdminRoute
