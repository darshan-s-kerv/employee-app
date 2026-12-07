import { SignInButton } from '@/features/auth/components/sign-in-button'

export const HomePage = () => {
	return (
		<main className="h-[calc(100vh-var(--header))] flex items-center justify-center">
			<div className="flex flex-col gap-4 items-center">
				<h1 className="flex flex-col text-center text-3xl">
					<span>Welcome to</span>
					<span className="text-primary">Team directory</span>
				</h1>
				<div>
					<SignInButton>Sign in to continue</SignInButton>
				</div>
			</div>
		</main>
	)
}
