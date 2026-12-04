import { useTheme } from '@/components/theme-provider'

export function ModeToggle() {
	const { theme, setTheme } = useTheme()

	return (
		<select
			aria-label="Choose theme"
			className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
			value={theme}
			onChange={(event) => {
				const value = event.currentTarget.value
				if (value === 'light' || value === 'dark' || value === 'system') {
					setTheme(value)
				}
			}}
		>
			<option value="light">Light</option>
			<option value="dark">Dark</option>
			<option value="system">System</option>
		</select>
	)
}
