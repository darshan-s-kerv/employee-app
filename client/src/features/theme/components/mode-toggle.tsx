import { Select } from '@/components/ui/select'
import type { Theme } from '@/types'
import { useTheme } from '../hooks/use-theme'

export function ModeToggle() {
	const { theme, setTheme } = useTheme()

	return (
		<Select
			id="mode-toggle"
			value={theme}
			onChange={(e) => setTheme(e.target.value as Theme)}
			label="Mode toggle"
			className="[&_label]:sr-only"
		>
			<option value="light">Light</option>
			<option value="dark">Dark</option>
			<option value="system">System</option>
		</Select>
	)
}
