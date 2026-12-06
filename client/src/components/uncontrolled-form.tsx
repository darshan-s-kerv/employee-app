import type { Ref } from 'react'
import { EMPLOYEE_ROLES } from '@/constants'
import type { Employee } from '@/types'
import { Input } from './ui/input'
import { Select } from './ui/select'
import { Button } from './ui/button'
import { ModalFooter } from './ui/modal'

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
				const role = EMPLOYEE_ROLES.find((employeeRole) => employeeRole === formData.get('role'))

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
			<ModalFooter>
				<Button type="submit" disabled={saveStatus === 'saving'}>
					{saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved' : 'Save'}
				</Button>
			</ModalFooter>
		</form>
	)
}
