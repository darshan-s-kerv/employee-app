import { EmployeeCard } from './employee-card'
import type { Employee } from '@/types'

interface EmployeesListProps {
	employees: Employee[]
}

export const EmployeesList = ({ employees }: EmployeesListProps) => {
	function onView(employee: Employee) {
		alert(`Name: ${employee.name}, Role: ${employee.role}`)
	}

	return (
		<div className="employees-list">
			{employees.map((employee) => (
				<EmployeeCard key={employee.id} employee={employee} onView={onView} />
			))}
		</div>
	)
}
