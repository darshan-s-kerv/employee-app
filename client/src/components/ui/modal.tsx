import { cn } from '@/lib/cn'
import { type ComponentProps } from 'react'

interface ModalProps extends ComponentProps<'div'> {
	onModalClose: () => void
}

export const Modal = ({ onModalClose, children, className, ...props }: ModalProps) => {
	return (
		<div
			className="fixed inset-0 z-10 flex items-center justify-center bg-background/50 backdrop-blur-xs"
			{...props}
			onClick={onModalClose}
		>
			<div
				className={cn(
					'rounded-lg bg-card p-4 text-foreground shadow-lg border-border border space-y-4 relative',
					className
				)}
				onClick={(e) => e.stopPropagation()}
			>
				{children}
			</div>
		</div>
	)
}

export const ModalHeader = ({ children, className, ...props }: ComponentProps<'div'>) => {
	return (
		<div className={cn('flex items-center justify-between', className)} {...props}>
			<h2 className="font-semibold">{children}</h2>
		</div>
	)
}

export const ModalBody = ({ children, ...props }: ComponentProps<'div'>) => {
	return <div {...props}>{children}</div>
}

export const ModalFooter = ({ className, children }: ComponentProps<'div'>) => {
	return <div className={cn('flex items-center justify-end', className)}>{children}</div>
}
