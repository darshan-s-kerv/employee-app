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
		signIn(state) {
			state.isAuthenticated = true
			localStorage.setItem('isAuthenticated', 'true')
		},
		signOut(state) {
			state.isAuthenticated = false
			localStorage.removeItem('isAuthenticated')
		}
	}
})

export const { signIn, signOut } = authSlice.actions
export default authSlice.reducer
