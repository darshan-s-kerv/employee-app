import { cn } from '@/lib/cn'
import type { ComponentProps, ReactNode } from 'react'

interface ButtonProps extends ComponentProps<'button'> {
	children: ReactNode
}

export const Button = ({ ref, children, className, ...props }: ButtonProps) => {
	return (
		<button
			ref={ref}
			className={cn(
				`cursor-pointer text-sm rounded-lg h-8 px-4 disabled:cursor-not-allowed disabled:opacity-50 border bg-accent text-accent-foreground hover:bg-accent/70 hover:text-accent-foreground/70 transition-colors duration-200`,
				className
			)}
			{...props}
		>
			{children}
		</button>
	)
}
