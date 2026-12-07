import { createSlice } from '@reduxjs/toolkit'

type AuthState = {
	isAuthenticated: boolean
}

const initialState: AuthState = {
	isAuthenticated: localStorage.getItem('isAuthenticated') === 'true'
}

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		signInAction(state) {
			state.isAuthenticated = true
			localStorage.setItem('isAuthenticated', 'true')
		},
		signOutAction(state) {
			state.isAuthenticated = false
			localStorage.removeItem('isAuthenticated')
		}
	}
})

export const { signInAction, signOutAction } = authSlice.actions
export default authSlice.reducer
