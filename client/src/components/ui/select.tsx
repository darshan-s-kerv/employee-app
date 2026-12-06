import { cn } from '@/lib/cn'
import type { ComponentProps, ReactNode } from 'react'

interface SelectProps extends ComponentProps<'select'> {
	children: ReactNode
	label?: string
}

export const Select = ({
	value,
	defaultValue,
	label,
	id,
	ref,
	children,
	className,
	...props
}: SelectProps) => {
	return (
		<div>
			{label && (
				<label className="text-xs text-foreground/80" htmlFor={id}>
					{label}
				</label>
			)}
			<select
				ref={ref}
				id={id}
				value={value}
				defaultValue={defaultValue}
				className={cn(
					`text-sm w-full rounded-md px-2 h-8 border cursor-pointer [&_option]:bg-background [&_option]:text-foreground`,
					className
				)}
				{...props}
			>
				{children}
			</select>
		</div>
	)
}
