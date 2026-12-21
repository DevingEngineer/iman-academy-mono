import { CanceledError } from 'axios'
import {
	ensureCsrfCookie,
	http,
	refreshAccessToken,
	waitForPendingRefresh,
} from './http'
import {
	applySession,
	beginAuthTransition,
	canRefreshSession,
	expireSession,
	finishAuthTransition,
	getSessionVersion,
} from './lib/auth-lifecycle'
import { isRecord } from './lib/is-record'
import { logError } from './lib/log-error'
import { useAuthStore } from './store/auth'
import type {
	ChangePasswordRequest,
	CurrentUserResponse,
	ForgotPasswordRequest,
	GoogleCodeRequest,
	GoogleIdTokenRequest,
	LoginRequest,
	RegisterRequest,
	ResetPasswordRequest,
	TokenResponse,
} from './types'

type LoginPayload = LoginRequest | GoogleIdTokenRequest | GoogleCodeRequest

async function runAuthTransition<T>(
	operation: () => Promise<T>,
	enableRefreshOnSuccess: boolean
): Promise<T> {
	const transition = beginAuthTransition()

	let enableRefresh = transition.previousRefreshEnabled

	try {
		await waitForPendingRefresh()

		const result = await operation()

		enableRefresh = enableRefreshOnSuccess

		return result
	} finally {
		finishAuthTransition(transition, enableRefresh)
	}
}

async function loadCurrentUser(version: number): Promise<void> {
	if (!canRefreshSession(version)) {
		throw new CanceledError('Authentication session changed')
	}

	const user = await getCurrentUser()

	if (!canRefreshSession(version)) {
		throw new CanceledError('Authentication session changed')
	}

	useAuthStore.getState().setUser(user)
}

async function loginWithEndpoint(
	endpoint: string,
	payload: LoginPayload
): Promise<TokenResponse> {
	const data = await runAuthTransition(async () => {
		await ensureCsrfCookie()

		const { data } = await http.post<TokenResponse>(endpoint, payload)

		applySession(data?.accessToken, true)

		return data
	}, true)

	const version = getSessionVersion()

	try {
		await loadCurrentUser(version)
	} catch (error: unknown) {
		if (!(error instanceof CanceledError)) {
			logError('Failed to load current user after login', error)
		}
	}

	return data
}

export async function register(payload: RegisterRequest): Promise<void> {
	await ensureCsrfCookie()

	await http.post('/api/auth/frontend/register', payload)
}

export async function login(payload: LoginRequest): Promise<TokenResponse> {
	return loginWithEndpoint('/api/auth/frontend/login', payload)
}

export async function loginWithGoogleIdToken(
	payload: GoogleIdTokenRequest
): Promise<TokenResponse> {
	return loginWithEndpoint('/api/auth/frontend/google-id-token', payload)
}

export async function loginWithGoogleCode(
	payload: GoogleCodeRequest
): Promise<TokenResponse> {
	return loginWithEndpoint('/api/auth/frontend/google-code', payload)
}

export async function logout(): Promise<void> {
	return runAuthTransition(async () => {
		await http.post('/api/auth/frontend/logout')

		useAuthStore.getState().clearSession()
	}, false)
}

type RestoreSessionTask = {
	version: number
	promise: Promise<TokenResponse | null>
}

let restoreTask: RestoreSessionTask | null = null

async function restoreSession(version: number): Promise<TokenResponse | null> {
	try {
		const data = await refreshAccessToken()

		await loadCurrentUser(version)

		return data
	} catch {
		expireSession(version)

		return null
	}
}

export function refreshSession(): Promise<TokenResponse | null> {
	const version = getSessionVersion()

	if (!canRefreshSession(version)) {
		return Promise.resolve(null)
	}

	if (restoreTask?.version === version) {
		return restoreTask.promise
	}

	const promise: Promise<TokenResponse | null> = restoreSession(
		version
	).finally(() => {
		if (restoreTask?.promise === promise) {
			restoreTask = null
		}
	})

	restoreTask = {
		version,
		promise,
	}

	return promise
}

export async function forgotPassword(
	payload: ForgotPasswordRequest
): Promise<void> {
	await ensureCsrfCookie()

	await http.post('/api/auth/frontend/forgot-password', payload)
}

export async function resetPassword(
	payload: ResetPasswordRequest
): Promise<void> {
	await ensureCsrfCookie()

	await http.post('/api/auth/frontend/reset-password', payload)
}

export async function changePassword(
	payload: ChangePasswordRequest
): Promise<void> {
	await http.post('/api/auth/frontend/change-password', payload)
}

export async function getCurrentUser(): Promise<CurrentUserResponse> {
	const { data } = await http.get<unknown>('/api/auth/frontend/current-user')

	if (
		!isRecord(data) ||
		typeof data.id !== 'string' ||
		typeof data.email !== 'string' ||
		typeof data.userName !== 'string' ||
		typeof data.emailConfirmed !== 'boolean'
	) {
		throw new Error('Invalid current user response')
	}

	return {
		id: data.id,
		email: data.email,
		userName: data.userName,
		emailConfirmed: data.emailConfirmed,
	}
}
