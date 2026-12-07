import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '@/store'
import { signInAction, signOutAction } from '../auth-slice'

export const useAuth = () => {
	const dispatch = useDispatch<AppDispatch>()
	const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)

	return {
		isAuthenticated,
		signIn: () => dispatch(signInAction()),
		signOut: () => dispatch(signOutAction())
	}
}
