import type { ChangeEvent, Ref } from 'react'
import { EMPLOYEE_ROLES } from '@/constants'
import type { Employee } from '@/types'

interface ControlledFormProps {
	employee: Employee
	nameInputRef: Ref<HTMLInputElement>
	onInputChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
	onSave: (employee: Employee) => void
	saveStatus: 'idle' | 'saving' | 'saved'
}

export const ControlledForm = ({
	employee,
	nameInputRef,
	onInputChange,
	onSave,
	saveStatus
}: ControlledFormProps) => {
	return (
		<form
			onSubmit={(event) => {
				event.preventDefault()
				onSave(employee)
			}}
			className="space-y-4"
		>
			<div>
				<label htmlFor="employee-name" className="mb-1 block text-sm font-medium">
					Name
				</label>
				<input
					ref={nameInputRef}
					id="employee-name"
					name="name"
					type="text"
					required
					value={employee.name}
					onChange={onInputChange}
					className="w-full rounded border border-border bg-background px-3 py-2"
				/>
			</div>
			<div>
				<label htmlFor="employee-role" className="mb-1 block text-sm font-medium">
					Role
				</label>
				<select
					id="employee-role"
					name="role"
					value={employee.role}
					onChange={onInputChange}
					className="w-full rounded border border-border bg-background px-3 py-2"
				>
					{EMPLOYEE_ROLES.map((employeeRole) => (
						<option key={employeeRole} value={employeeRole}>
							{employeeRole}
						</option>
					))}
				</select>
			</div>
			<div>
				<button
					type="submit"
					disabled={saveStatus === 'saving'}
					className="rounded border border-border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
				>
					{saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved' : 'Save'}
				</button>
			</div>
		</form>
	)
}
