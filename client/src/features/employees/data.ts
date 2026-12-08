import type { Employee } from './types'

export const employees: Employee[] = [
	{
		id: '612da5ca-117b-460e-b53e-9d88f9cd59a4',
		name: 'John Doe',
		role: 'Developer'
	},
	{
		id: '297380af-e5c5-4e50-bcc6-0e62b405e13d',
		name: 'Jane Smith',
		role: 'Developer'
	},
	{
		id: 'e62f553a-1457-4de7-ac8e-4af4370dd436',
		name: 'Alice Johnson',
		role: 'Developer'
	},
	{
		id: '0b3ae00f-13a3-44b2-b38a-9d934b0f64d0',
		name: 'Bob Brown',
		role: 'Tester'
	},
	{
		id: 'bee307b2-5d66-4453-94dc-8c94c67ce904',
		name: 'Charlie Davis',
		role: 'Tester'
	}
]

export function getEmployees(): Promise<Employee[]> {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(employees)
		}, 2000)
	})
}

export function getEmployee(id: string | undefined): Employee | undefined {
	return employees.find((e) => e.id === id)
}
