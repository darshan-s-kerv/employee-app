import { Route, Routes } from 'react-router'
import { EmployeesPage } from './pages/employees-page'
import { RootLayout } from './components/layout/root-layout'
import { HomePage } from './pages/home-page'
import { ProtectedRoute } from './features/auth/components/protected-route'

const App = () => {
	return (
		<Routes>
			<Route path="/" element={<RootLayout />}>
				<Route path="/" element={<HomePage />} />
				<Route
					path="/employees"
					element={
						<ProtectedRoute>
							<EmployeesPage />
						</ProtectedRoute>
					}
				/>
			</Route>
		</Routes>
	)
}

export default App
