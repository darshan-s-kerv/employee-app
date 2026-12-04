import { useState } from 'react'
import type { Ref } from 'react'
import { EMPLOYEE_ROLES } from '@/constants'
import type { Employee, EmployeeRole } from '@/types'

interface ControlledFormProps {
	employee: Employee
	nameInputRef: Ref<HTMLInputElement>
}

export const ControlledForm = ({ employee, nameInputRef }: ControlledFormProps) => {
	const [name, setName] = useState(employee.name)
	const [role, setRole] = useState<EmployeeRole>(employee.role)

	return (
		<form onSubmit={(event) => event.preventDefault()} className="space-y-4">
			<div>
				<label htmlFor="employee-name" className="mb-1 block text-sm font-medium">
					Name
				</label>
				<input
					ref={nameInputRef}
					id="employee-name"
					type="text"
					value={name}
					onChange={(event) => setName(event.target.value)}
					className="w-full rounded border border-border bg-background px-3 py-2"
				/>
			</div>
			<div>
				<label htmlFor="employee-role" className="mb-1 block text-sm font-medium">
					Role
				</label>
				<select
					id="employee-role"
					value={role}
					onChange={(event) => setRole(event.target.value as EmployeeRole)}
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
