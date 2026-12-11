import { create } from 'zustand'
import type { CurrentUserResponse } from '../types'

type SessionData = {
	accessToken: string
	email: string | null
	role: string | null
}

type AuthData = {
	accessToken: string | null
	user: CurrentUserResponse | null
	email: string | null
	role: string | null
}

interface AuthState extends AuthData {
	setUser: (user: CurrentUserResponse | null) => void
	setSession: (session: SessionData, resetUser?: boolean) => void
	clearSession: () => void
}

const INITIAL_AUTH_STATE: AuthData = {
	accessToken: null,
	user: null,
	email: null,
	role: null,
}

export const useAuthStore = create<AuthState>((set) => ({
	...INITIAL_AUTH_STATE,

	setUser: (user) => set({ user }),

	setSession: (session, resetUser = false) =>
		set((state) => ({
			...session,
			user: resetUser ? null : state.user,
		})),

	clearSession: () => set(INITIAL_AUTH_STATE),
}))
