import { Outlet } from 'react-router'
import { Header } from '@/components/header'
import { useAuth } from '@/features/auth/hooks/useAuth'

export const RootLayout = () => {
	const { isAuthenticated } = useAuth()

	return (
		<>
			<Header isAuthenticated={isAuthenticated} />
			<Outlet />
		</>
	)
}
