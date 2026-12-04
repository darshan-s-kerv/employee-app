import { EmployeeCard } from './employee-card'
import { EMPLOYEE_ROLES } from '@/constants'
import type { Employee } from '@/types'
import { Loading } from './loading'
import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { EmployeeEditModal } from './employee-edit-modal'

interface EmployeesListProps {
	employees: Employee[]
	loading: boolean
	error: string | null
}

export const EmployeesList = ({ employees, loading, error }: EmployeesListProps) => {
	const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)

	function onView(employee: Employee) {
		setEditingEmployee(employee)
	}

	function onModalClose() {
		setEditingEmployee(null)
	}

	function onInputChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
		const { name, value } = event.currentTarget

		setEditingEmployee((currentEmployee) => {
			if (!currentEmployee) return currentEmployee
			if (name === 'name') return { ...currentEmployee, name: value }
			if (name === 'role') {
				const role = EMPLOYEE_ROLES.find((employeeRole) => employeeRole === value)
				if (role) return { ...currentEmployee, role }
			}
			return currentEmployee
		})
	}

	return (
		<div>
			{loading ? (
				<Loading />
			) : error ? (
				<p role="alert" className="text-sm text-destructive">
					{error}
				</p>
			) : employees.length === 0 ? (
				<p className="text-sm text-foreground text-center">No employees!</p>
			) : (
				<div className="grid grid-cols-2 gap-4">
					{employees.map((employee) => (
						<EmployeeCard key={employee.id} employee={employee} onView={onView} />
					))}
				</div>
			)}
			{editingEmployee && (
				<EmployeeEditModal
					employee={editingEmployee}
					onClose={onModalClose}
					onInputChange={onInputChange}
				/>
			)}
		</div>
	)
}
