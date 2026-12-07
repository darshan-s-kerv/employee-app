import { Route, Routes } from 'react-router'
import { EmployeesPage } from './pages/employees-page'
import { RootLayout } from './components/layout/root-layout'
import { HomePage } from './pages/home-page'
import { ProtectedRoute } from './features/auth/components/protected-route'
import { NotFound } from './components/not-found'

const App = () => {
	return (
		<Routes>
			<Route path="/" element={<RootLayout />}>
				<Route index element={<HomePage />} />
				<Route path="employees" element={<ProtectedRoute />}>
					<Route index element={<EmployeesPage />} />
				</Route>
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	)
}

export default App
