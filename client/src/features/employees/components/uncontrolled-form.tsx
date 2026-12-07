import type { Ref } from 'react'
import { EMPLOYEE_ROLES } from '../constants'
import type { Employee, EmployeeRole } from '../types'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'

interface UncontrolledFormProps {
	editingEmployee: Employee
	nameInputRef: Ref<HTMLInputElement>
	onSave: (employee: Employee) => void
	saveStatus: 'idle' | 'saving' | 'saved'
}

export const UncontrolledForm = ({
	editingEmployee,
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
				const role = formData.get('role') as EmployeeRole
				if (typeof name !== 'string' || !role) return
				onSave({ ...editingEmployee, name, role })
			}}
			className="space-y-4"
		>
			<Input
				id="employee-name"
				name="name"
				label="Name"
				type="text"
				required
				ref={nameInputRef}
				defaultValue={editingEmployee.name}
			/>
			<Select id="employee-role" label="Role" name="role" defaultValue={editingEmployee.role}>
				{EMPLOYEE_ROLES.map((employeeRole) => (
					<option key={employeeRole} value={employeeRole}>
						{employeeRole}
					</option>
				))}
			</Select>
			<div className="flex items-center justify-end">
				<Button type="submit" disabled={saveStatus === 'saving'}>
					{saveStatus === 'saving' ? 'Saving...' : 'Save'}
				</Button>
			</div>
		</form>
	)
}
