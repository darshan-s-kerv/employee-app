import { ThemeProvider } from './components/theme-provider'
import { EmployeePage } from './pages/employee-page'

const App = () => {
	return (
		<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
			<EmployeePage />
		</ThemeProvider>
	)
}

export default App
