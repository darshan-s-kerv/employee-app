import { ModeToggle } from '@/components/theme-toggle'
import { Brand } from '@/components/layout/brand'

export const Header = () => {
	return (
		<header className="h-12 flex items-center justify-between bg-background border-b border-border px-4">
			<div className="header-left">
				<Brand />
			</div>
			<div className="header-right">
				<ModeToggle />
			</div>
		</header>
	)
}
