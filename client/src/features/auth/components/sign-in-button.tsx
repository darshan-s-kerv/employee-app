import { Button } from '@/components/ui/button'
import { useAuth } from '../hooks/use-auth'
import { useNavigate } from 'react-router'

export const SignInButton = ({ children }: { children?: string }) => {
	const { signIn } = useAuth()
	const navigate = useNavigate()

	const handleSignIn = () => {
		signIn()
		navigate('/employees')
	}

	return <Button onClick={handleSignIn}>{children ?? 'Sign in'}</Button>
}
