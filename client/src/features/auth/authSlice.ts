import { createSlice } from '@reduxjs/toolkit'

type AuthState = {
	isAuthenticated: boolean
}

const initialState: AuthState = {
	isAuthenticated: false
}

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		toggleAuthentication(state) {
			state.isAuthenticated = !state.isAuthenticated
		},
		signIn(state) {
			state.isAuthenticated = true
		},
		signOut(state) {
			state.isAuthenticated = false
		}
	}
})

export const { toggleAuthentication, signIn, signOut } = authSlice.actions
export default authSlice.reducer
