import { useEffect, useState, type ChangeEvent, type Ref } from 'react'
import { EMPLOYEE_ROLES } from '@/constants'
import type { Employee } from '@/types'
import { Input } from './ui/input'
import { Select } from './ui/select'
import { Button } from './ui/button'
import { ModalFooter } from './ui/modal'

interface ControlledFormProps {
	editingEmployee: Employee
	nameInputRef: Ref<HTMLInputElement>
	onInputChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
	onSave: (employee: Employee) => void
	saveStatus: 'idle' | 'saving' | 'saved'
}

export const ControlledForm = ({
	editingEmployee,
	nameInputRef,
	onInputChange,
	onSave,
	saveStatus
}: ControlledFormProps) => {
	const [error, setError] = useState<string>()

	useEffect(() => {
		if (editingEmployee.name.trim().length === 0) {
			setError('Name cannot be empty')
		} else {
			setError('')
		}
	}, [editingEmployee])

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault()
				if (editingEmployee.name.trim().length === 0) {
					return
				}
				onSave(editingEmployee)
			}}
			className="space-y-4"
		>
			<Input
				placeholder="Enter employee name"
				id="employee-name"
				label="Employee name"
				onChange={onInputChange}
				name="name"
				value={editingEmployee.name}
				ref={nameInputRef}
				error={error}
			/>
			<Select
				id="employee-role"
				name="role"
				label="Role"
				value={editingEmployee.role}
				onChange={onInputChange}
			>
				{EMPLOYEE_ROLES.map((employeeRole) => (
					<option key={employeeRole} value={employeeRole}>
						{employeeRole}
					</option>
				))}
			</Select>
			<ModalFooter>
				<Button type="submit" disabled={saveStatus === 'saving' || error !== null}>
					{saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved' : 'Save'}
				</Button>
			</ModalFooter>
		</form>
	)
}
