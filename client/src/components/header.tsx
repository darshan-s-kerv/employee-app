import { ModeToggle } from '@/features/theme/components/mode-toggle'
import { Brand } from '@/components/brand'
import { SignInButton } from '@/features/auth/components/sign-in-button'
import { SignOutButton } from '@/features/auth/components/sign-out-button'

interface HeaderProps {
	isAuthenticated: boolean
}

export const Header = ({ isAuthenticated }: HeaderProps) => {
	return (
		<header className="h-(--header) flex items-center justify-between bg-background border-b border-border px-4">
			<div className="header-left">
				<Brand />
			</div>
			<div className="header-right flex items-center gap-2">
				{isAuthenticated ? <SignOutButton /> : <SignInButton />}
				<ModeToggle />
			</div>
		</header>
	)
}
