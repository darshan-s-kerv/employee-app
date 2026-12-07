import { configureStore } from '@reduxjs/toolkit'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router'
import { ThemeProvider } from './features/theme/components/theme-provider'
import authReducer from './features/auth/auth-slice'
import App from './App'

function renderApp(path: string, isAuthenticated = false) {
	const store = configureStore({
		reducer: { auth: authReducer },
		preloadedState: { auth: { isAuthenticated } }
	})

	return render(
		<Provider store={store}>
			<ThemeProvider defaultTheme="light">
				<MemoryRouter initialEntries={[path]}>
					<App />
				</MemoryRouter>
			</ThemeProvider>
		</Provider>
	)
}

afterEach(() => {
	cleanup()
	localStorage.clear()
})

describe('team directory routes', () => {
	it('updates the shared header after signing in from the home page', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const header = screen.getByRole('banner')

		expect(within(header).getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
		await user.click(screen.getByRole('button', { name: 'Sign in to continue' }))

		expect(within(header).getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
	})

	it('redirects signed-out visitors from employee details to the home page', () => {
		renderApp('/employees/612da5ca-117b-460e-b53e-9d88f9cd59a4')

		expect(screen.getByRole('heading', { name: /team directory/i })).toBeInTheDocument()
		expect(screen.getByRole('button', { name: 'Sign in to continue' })).toBeInTheDocument()
	})

	it('renders employee details for signed-in visitors', () => {
		renderApp('/employees/612da5ca-117b-460e-b53e-9d88f9cd59a4', true)

		expect(screen.getByRole('heading', { name: 'Welcome John' })).toBeInTheDocument()
		expect(screen.getByText('John Doe')).toBeInTheDocument()
		expect(screen.getByText('Developer')).toBeInTheDocument()
	})

	it('shows a useful fallback for an unknown employee ID', () => {
		renderApp('/employees/unknown-id', true)

		expect(screen.getByText('404')).toBeInTheDocument()
		expect(screen.getByText('Employee not found')).toBeInTheDocument()
	})
})
