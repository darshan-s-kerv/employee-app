import type { ChangeEvent, Ref } from 'react'
import { EMPLOYEE_ROLES } from '@/constants'
import type { Employee } from '@/types'
import { Input } from './ui/input'
import { Select } from './ui/select'
import { Button } from './ui/button'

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
			<Input
				placeholder="Enter employee name"
				id="employee-name"
				label="Employee name"
				onChange={onInputChange}
				name="name"
				value={employee.name}
				ref={nameInputRef}
			/>
			<Select
				id="employee-role"
				name="role"
				label="Role"
				value={employee.role}
				onChange={onInputChange}
			>
				{EMPLOYEE_ROLES.map((employeeRole) => (
					<option key={employeeRole} value={employeeRole}>
						{employeeRole}
					</option>
				))}
			</Select>
			<div className="flex items-center justify-end">
				<Button type="submit" disabled={saveStatus === 'saving'}>
					{saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved' : 'Save'}
				</Button>
			</div>
		</form>
	)
}
