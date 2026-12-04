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
		<div className="grid gap-3 sm:grid-cols-2">
			{employees.map((employee) => (
				<EmployeeCard key={employee.id} employee={employee} onView={onView} />
			))}
		</div>
	)
}
