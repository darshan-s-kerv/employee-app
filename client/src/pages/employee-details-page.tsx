import { NotFound } from '@/components/not-found'
import { getEmployee } from '@/features/employees/data'
import { useParams } from 'react-router'

export const EmployeeDetailsPage = () => {
	const { id } = useParams<{ id: string }>()

	if (!id) {
		return <NotFound>Employee not found</NotFound>
	}

	const employee = getEmployee(id)

	if (!employee) {
		return <NotFound>Employee not found</NotFound>
	}

	const firstName = employee.name.split(' ')[0]

	return (
		<main className="max-w-xl mx-auto py-4 space-y-4">
			<h1 className="text-2xl">
				Welcome <span className="font-bold">{firstName}</span>
			</h1>
			<div className="max-w-sm mx-auto pt-4">
				<div className="flex items-center justify-between">
					<span>Full name:</span>
					<span>{employee.name}</span>
				</div>
				<div className="flex items-center justify-between">
					<span>Role:</span>
					<span>{employee.role}</span>
				</div>
			</div>
		</main>
	)
}
