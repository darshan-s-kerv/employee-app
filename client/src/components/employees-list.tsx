import { EmployeeCard } from './employee-card'
import type { Employee } from '@/types'
import { Loading } from './loading'

interface EmployeesListProps {
	employees: Employee[]
	loading: boolean
	error: string | null
}

export const EmployeesList = ({
	employees,
	loading,
	error
}: EmployeesListProps) => {
	function onView(employee: Employee) {
		alert(`Name: ${employee.name}, Role: ${employee.role}`)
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
						<EmployeeCard
							key={employee.id}
							employee={employee}
							onView={onView}
						/>
					))}
				</div>
			)}
		</div>
	)
}
