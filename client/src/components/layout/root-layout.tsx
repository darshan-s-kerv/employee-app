import { Outlet } from 'react-router'
import { Header } from './header'

export const RootLayout = () => {
	return (
		<>
			<Header />
			<Outlet />
		</>
	)
}
