import { useAuth } from '../hooks/use-auth'
import { Navigate, Outlet } from 'react-router'

export const ProtectedRoute = () => {
	const { isAuthenticated } = useAuth()

	if (!isAuthenticated) return <Navigate to="/" replace />

	return <Outlet />
}
