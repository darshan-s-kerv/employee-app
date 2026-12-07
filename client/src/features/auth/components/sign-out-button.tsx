import { Button } from '@/components/ui/button'
import { useAuth } from '../hooks/use-auth'
import { useNavigate } from 'react-router'

export const SignOutButton = ({ children }: { children?: string }) => {
	const { signOut } = useAuth()
	const navigate = useNavigate()

	const handleSignOut = () => {
		signOut()
		navigate('/')
	}

	return <Button onClick={handleSignOut}>{children ?? 'Sign out'}</Button>
}
