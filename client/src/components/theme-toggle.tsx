import { useTheme } from '@/components/theme-provider'
import { Select } from './ui/select'
import type { Theme } from '@/types'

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
