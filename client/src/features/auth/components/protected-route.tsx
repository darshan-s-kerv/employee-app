import type { ReactNode } from 'react'
import { useAuth } from '../hooks/useAuth'
import { Navigate } from 'react-router'

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
	const { isAuthenticated } = useAuth()

	if (!isAuthenticated) return <Navigate to="/" replace />

	return <>{children}</>
}
