import type { ReactNode } from 'react'

export const NotFound = ({ children }: { children?: ReactNode }) => {
	return (
		<main className="h-[calc(100vh-var(--header))] flex items-center justify-center">
			<div className="flex flex-col gap-2 items-center">
				<span className="text-primary text-6xl font-bold">404</span>
				<span className="text-2xl">{children ?? 'Page not found!'}</span>
			</div>
		</main>
	)
}
