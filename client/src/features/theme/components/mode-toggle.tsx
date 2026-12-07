import { Select } from '@/components/ui/select'
import type { Theme } from '@/types'
import { useTheme } from '../hooks/use-theme'

export function ModeToggle() {
	const { theme, setTheme } = useTheme()

	return (
		<Select value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
			<option value="light">Light</option>
			<option value="dark">Dark</option>
			<option value="system">System</option>
		</Select>
	)
}
