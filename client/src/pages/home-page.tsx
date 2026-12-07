import { SignInButton } from '@/features/auth/components/sign-in-button'

export const HomePage = () => {
	return (
		<main className="h-[calc(100vh-(var(--spacing)*12))] flex items-center justify-center">
			<div className="flex flex-col gap-4 items-center">
				<div className="flex flex-col text-center text-3xl">
					<span>Welcome to</span>
					<span className="text-primary">Team directory</span>
				</div>
				<div>
					<SignInButton>Sign in to continue</SignInButton>
				</div>
			</div>
		</main>
	)
}
