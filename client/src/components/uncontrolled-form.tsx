import type { Ref } from 'react'
import { EMPLOYEE_ROLES } from '@/constants'
import type { Employee } from '@/types'

interface UncontrolledFormProps {
	employee: Employee
	nameInputRef: Ref<HTMLInputElement>
	onSave: (employee: Employee) => void
	saveStatus: 'idle' | 'saving' | 'saved'
}

export const UncontrolledForm = ({
	employee,
	nameInputRef,
	onSave,
	saveStatus
}: UncontrolledFormProps) => {
	return (
		<form
			onSubmit={(event) => {
				event.preventDefault()
				const formData = new FormData(event.currentTarget)
				const name = formData.get('name')
				const role = EMPLOYEE_ROLES.find((employeeRole) => employeeRole === formData.get('role'))

				if (typeof name !== 'string' || !role) return
				onSave({ ...employee, name, role })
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
					defaultValue={employee.name}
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
					defaultValue={employee.role}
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
