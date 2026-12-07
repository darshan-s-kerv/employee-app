import { EmployeeCard } from './employee-card'
import type { Employee, EmployeeRole } from '../types'
import { Loading } from '@/components/loading'
import { useCallback, useEffect, useReducer, useState } from 'react'
import type { ChangeEvent } from 'react'
import { EmployeeEditModal } from './employee-edit-modal'
import { useDisclosure } from '@/hooks/use-disclosure'

type SaveStatus = 'idle' | 'saving' | 'saved'
type SaveStatusAction = 'start' | 'complete' | 'reset'

function saveStatusReducer(status: SaveStatus, action: SaveStatusAction): SaveStatus {
	switch (action) {
		case 'start':
			return 'saving'
		case 'complete':
			return status === 'saving' ? 'saved' : status
		case 'reset':
			return 'idle'
	}
}

interface EmployeesListProps {
	employees: Employee[]
	onEmployeeUpdate: (employee: Employee) => void
	loading: boolean
	error: string | null
}

export const EmployeesList = ({
	employees,
	onEmployeeUpdate,
	loading,
	error
}: EmployeesListProps) => {
	const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
	const [saveStatus, dispatchSaveStatus] = useReducer(saveStatusReducer, 'idle')
	const { isOpen, onOpen, onClose } = useDisclosure()

	useEffect(() => {
		if (saveStatus !== 'saving') return

		const timeoutId = setTimeout(() => dispatchSaveStatus('complete'), 1000)
		return () => clearTimeout(timeoutId)
	}, [saveStatus])

	const onSelect = useCallback(
		(employee: Employee) => {
			setEditingEmployee(employee)
			onOpen()
			dispatchSaveStatus('reset')
		},
		[onOpen]
	)

	function onModalClose() {
		onClose()
		setEditingEmployee(null)
		dispatchSaveStatus('reset')
	}

	function onInputChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
		dispatchSaveStatus('reset')
		const { name, value } = event.currentTarget

		setEditingEmployee((currentEmployee) => {
			if (!currentEmployee) return currentEmployee
			if (name === 'name') return { ...currentEmployee, name: value }
			if (name === 'role') return { ...currentEmployee, role: value as EmployeeRole }
			return currentEmployee
		})
	}

	function onSave(editingEmployee: Employee) {
		onEmployeeUpdate(editingEmployee)
		dispatchSaveStatus('start')
	}

	let content

	if (loading) {
		content = <Loading />
	} else if (error) {
		content = (
			<p role="alert" className="text-sm text-destructive">
				{error}
			</p>
		)
	} else if (employees.length === 0) {
		content = <p className="text-sm text-foreground text-center">No employees!</p>
	} else {
		content = (
			<div className="grid grid-cols-2 gap-4">
				{employees.map((employee) => (
					<EmployeeCard key={employee.id} employee={employee} onSelect={onSelect} />
				))}
			</div>
		)
	}

	return (
		<div>
			{content}
			{isOpen && editingEmployee && (
				<EmployeeEditModal
					editingEmployee={editingEmployee}
					onModalClose={onModalClose}
					onInputChange={onInputChange}
					onSave={onSave}
					saveStatus={saveStatus}
				/>
			)}
		</div>
	)
}
