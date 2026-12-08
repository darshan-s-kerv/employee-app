import { SignInButton } from '@/features/auth/components/sign-in-button'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'

export const HomePage = () => {
	const { isAuthenticated } = useAuth()
	const navigate = useNavigate()

	useEffect(() => {
		let timeout: number
		if (isAuthenticated) {
			timeout = setTimeout(() => {
				navigate(-1)
			}, 3000)
		}

		return () => clearTimeout(timeout)
	}, [isAuthenticated])

	let content

	if (isAuthenticated) {
		content = (
			<>
				<h1 className="text-3xl text-center">You have already signed in</h1>
				<p className="text-center">Navigating back...</p>
			</>
		)
	} else {
		content = (
			<>
				<h1 className="flex flex-col text-center text-3xl">
					<span>Welcome to</span>
					<span className="text-primary">Team directory</span>
				</h1>
				<div>
					<SignInButton>Sign in to continue</SignInButton>
				</div>
			</>
		)
	}

	return (
		<main className="h-[calc(100vh-var(--header))] flex items-center justify-center">
			<div className="flex flex-col gap-4 items-center">{content}</div>
		</main>
	)
}
