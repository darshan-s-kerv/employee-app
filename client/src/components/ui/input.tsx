import type { ComponentProps } from 'react'

interface InputProps extends ComponentProps<'input'> {
	label?: string
}

export const Input = ({ label, id, ref, className, ...props }: InputProps) => {
	return (
		<div className={className}>
			{label && (
				<label className="text-xs text-foreground/80" htmlFor={id}>
					{label}
				</label>
			)}
			<input className="text-sm w-full rounded-md px-2 h-8 border" ref={ref} id={id} {...props} />
		</div>
	)
}
