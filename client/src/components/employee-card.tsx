import type { Employee } from '@/types'

interface EmployeeCardProps {
	employee: Employee
	onView: (employee: Employee) => void
}

export const EmployeeCard = ({ employee, onView }: EmployeeCardProps) => {
	return (
		<div className="employee-card" onClick={() => onView(employee)}>
			<h2>{employee.name}</h2>
			<span>{employee.role}</span>
		</div>
	)
}
