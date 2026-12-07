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

	return <main>{id}</main>
}
