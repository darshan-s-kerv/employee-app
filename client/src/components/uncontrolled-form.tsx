import type { Ref } from 'react'
import { EMPLOYEE_ROLES } from '@/constants'
import type { Employee } from '@/types'

interface UncontrolledFormProps {
	employee: Employee
	nameInputRef: Ref<HTMLInputElement>
}

export const UncontrolledForm = ({ employee, nameInputRef }: UncontrolledFormProps) => {
	return (
		<form onSubmit={(event) => event.preventDefault()} className="space-y-4">
			<div>
				<label htmlFor="employee-name" className="mb-1 block text-sm font-medium">
					Name
				</label>
				<input
					ref={nameInputRef}
					id="employee-name"
					name="name"
					type="text"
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
		</form>
	)
}
