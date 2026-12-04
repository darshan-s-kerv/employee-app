import { EmployeeCard } from './employee-card'
import type { Employee } from '@/types'
import { Loading } from './loading'
import { useState } from 'react'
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
			{editingEmployee && <EmployeeEditModal employee={editingEmployee} onClose={onModalClose} />}
		</div>
	)
}
