import type { Employee } from '@/types'

interface EmployeeCardProps {
	employee: Employee
	onView: (employee: Employee) => void
}

export const EmployeeCard = ({ employee, onView }: EmployeeCardProps) => {
	return (
		<button
			type="button"
			onClick={() => onView(employee)}
			className="w-full cursor-pointer rounded border border-gray-200 bg-white p-4 text-left hover:bg-gray-50"
		>
			<span className="block font-semibold">{employee.name}</span>
			<span className="text-sm text-gray-600">{employee.role}</span>
		</button>
	)
}
