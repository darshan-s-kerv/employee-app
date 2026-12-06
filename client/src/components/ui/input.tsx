import { cn } from '@/lib/cn'
import type { ComponentProps } from 'react'

interface InputProps extends ComponentProps<'input'> {
	label?: string
	error?: string
}

export const Input = ({ label, id, ref, className, error, ...props }: InputProps) => {
	return (
		<div className={cn('space-y-1', className)}>
			{label && (
				<label className="text-xs text-foreground/80" htmlFor={id}>
					{label}
				</label>
			)}
			<input className="text-sm w-full rounded-md px-2 h-8 border" ref={ref} id={id} {...props} />
			{error && error.length > 0 && <p className="text-xs text-destructive">{error}</p>}
		</div>
	)
}
