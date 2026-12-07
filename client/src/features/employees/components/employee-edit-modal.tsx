import { useEffect, useRef } from 'react'
import type { ChangeEvent } from 'react'
import type { Employee } from '../types'
import { ControlledForm } from './controlled-form'
import { UncontrolledForm } from './uncontrolled-form'
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal'

interface EmployeeDetailsModalProps {
	editingEmployee: Employee
	onModalClose: () => void
	onInputChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
	onSave: (employee: Employee) => void
	saveStatus: 'idle' | 'saving' | 'saved'
}

export const EmployeeEditModal = ({
	editingEmployee,
	onModalClose,
	onInputChange,
	onSave,
	saveStatus
}: EmployeeDetailsModalProps) => {
	const nameInputRef = useRef<HTMLInputElement>(null)
	const form = new URLSearchParams(window.location.search).get('form')

	useEffect(() => {
		nameInputRef.current?.focus()
	}, [])

	return (
		<Modal onModalClose={onModalClose} className="w-sm">
			<ModalHeader>Edit employee</ModalHeader>
			<ModalBody>
				{form === 'uncontrolled' ? (
					<UncontrolledForm
						editingEmployee={editingEmployee}
						nameInputRef={nameInputRef}
						onSave={onSave}
						saveStatus={saveStatus}
					/>
				) : (
					<ControlledForm
						editingEmployee={editingEmployee}
						nameInputRef={nameInputRef}
						onInputChange={onInputChange}
						onSave={onSave}
						saveStatus={saveStatus}
					/>
				)}
			</ModalBody>
		</Modal>
	)
}
