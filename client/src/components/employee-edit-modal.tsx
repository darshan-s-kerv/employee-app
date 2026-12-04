import { useEffect, useRef } from 'react'
import type { Employee } from '@/types'

interface EmployeeDetailsModalProps {
	employee: Employee
	onClose: () => void
}

export const EmployeeEditModal = ({ employee, onClose }: EmployeeDetailsModalProps) => {
	const nameInputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		nameInputRef.current?.focus()
	}, [])

	return (
		<div
			className="fixed inset-0 z-10 flex items-center justify-center bg-background/40 p-4"
			onClick={onClose}
		>
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby="employee-details-title"
				className="w-full max-w-sm rounded-lg bg-background p-6 text-foreground shadow-lg border-border border space-y-4"
				onClick={(e) => {
					e.stopPropagation()
				}}
			>
				<div className="flex items-center justify-between">
					<h2 id="employee-details-title" className="text-lg font-semibold">
						Employee details
					</h2>
					<button
						type="button"
						onClick={onClose}
						className="rounded px-2 py-1 text-sm cursor-pointer"
					>
						X
					</button>
				</div>
				<div className="">
					<label htmlFor="employee-name" className="mb-1 block text-sm font-medium">
						Name
					</label>
					<input
						ref={nameInputRef}
						id="employee-name"
						type="text"
						value={employee.name}
						readOnly
						className="w-full rounded border border-border bg-background px-3 py-2"
					/>
				</div>
				<p>
					<span className="font-medium">Role: </span>
					{employee.role}
				</p>
			</div>
		</div>
	)
}
