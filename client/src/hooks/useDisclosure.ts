import { useState } from 'react'

export const useDisclosure = (initialState = false) => {
	const [isOpen, setIsOpen] = useState(initialState)

	function onOpen() {
		setIsOpen(true)
	}

	function onClose() {
		setIsOpen(false)
	}

	function onToggle() {
		setIsOpen((currentState) => !currentState)
	}

	return { isOpen, onOpen, onClose, onToggle }
}
