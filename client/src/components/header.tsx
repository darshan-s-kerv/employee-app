import { ModeToggle } from '@/features/theme/components/mode-toggle'
import { Brand } from '@/components/brand'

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
