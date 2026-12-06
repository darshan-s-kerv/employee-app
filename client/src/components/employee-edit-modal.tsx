import { useEffect, useRef } from 'react'
import type { ChangeEvent } from 'react'
import type { Employee } from '@/types'
import { ControlledForm } from './controlled-form'
import { UncontrolledForm } from './uncontrolled-form'

interface EmployeeDetailsModalProps {
	employee: Employee
	onClose: () => void
	onInputChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
	onSave: (employee: Employee) => void
	saveStatus: 'idle' | 'saving' | 'saved'
}

export const EmployeeEditModal = ({
	employee,
	onClose,
	onInputChange,
	onSave,
	saveStatus
}: EmployeeDetailsModalProps) => {
	const nameInputRef = useRef<HTMLInputElement>(null)
	const form = new URLSearchParams(window.location.search).get('form')

	useEffect(() => {
		nameInputRef.current?.focus()
	}, [])

	return (
		<div
			className="fixed inset-0 z-10 flex items-center justify-center bg-background/50 backdrop-blur-xs p-4"
			onClick={onClose}
		>
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby="employee-details-title"
				className="w-full max-w-sm rounded-lg bg-card p-4 text-foreground shadow-lg border-border border space-y-4"
				onClick={(e) => {
					e.stopPropagation()
				}}
			>
				<div className="flex items-center justify-between">
					<h2 id="employee-details-title" className="font-semibold">
						Edit employee
					</h2>
					<button
						type="button"
						onClick={onClose}
						className="rounded px-2 py-1 text-sm cursor-pointer"
					>
						X
					</button>
				</div>
				<div>
					{form === 'uncontrolled' ? (
						<UncontrolledForm
							employee={employee}
							nameInputRef={nameInputRef}
							onSave={onSave}
							saveStatus={saveStatus}
						/>
					) : (
						<ControlledForm
							employee={employee}
							nameInputRef={nameInputRef}
							onInputChange={onInputChange}
							onSave={onSave}
							saveStatus={saveStatus}
						/>
					)}
				</div>
			</div>
		</div>
	)
}
