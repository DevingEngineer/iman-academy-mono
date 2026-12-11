import axios, {
	AxiosError,
	CanceledError,
	InternalAxiosRequestConfig,
} from 'axios'
import {
	applySession,
	canRefreshSession,
	expireSession,
	getSessionVersion,
	isAuthTransitionActive,
	isSessionCurrent,
} from './lib/auth-lifecycle'
import { useAuthStore } from './store/auth'
import type { TokenResponse } from './types'

const API_URL = process.env.NEXT_PUBLIC_API_URL as string
const HTTP_TIMEOUT_MS = 30_000
const AUTH_TIMEOUT_MS = 15_000

const CSRF_COOKIE_NAME = 'XSRF-TOKEN'
const CSRF_HEADER_NAME = 'X-XSRF-TOKEN'

const REFRESH_ENDPOINT = '/api/auth/frontend/refresh-token'

const AUTH_TRANSITION_ENDPOINTS = new Set([
	'/api/auth/frontend/login',
	'/api/auth/frontend/google-id-token',
	'/api/auth/frontend/google-code',
	'/api/auth/frontend/logout',
])

const AUTH_ENDPOINTS_WITHOUT_REFRESH = new Set([
	...AUTH_TRANSITION_ENDPOINTS,
	'/api/auth/frontend/register',
	'/api/auth/frontend/forgot-password',
	'/api/auth/frontend/reset-password',
	REFRESH_ENDPOINT,
])

type SessionRequestConfig = InternalAxiosRequestConfig & {
	_retry?: boolean
	_sessionVersion?: number
}

export const http = axios.create({
	baseURL: API_URL,
	withCredentials: true,
	timeout: HTTP_TIMEOUT_MS,
})

function readCookie(name: string): string | null {
	if (typeof document === 'undefined') return null

	const prefix = `${name}=`

	const cookie = document.cookie
		.split(';')
		.map((item) => item.trim())
		.find((item) => item.startsWith(prefix))

	if (!cookie) return null

	const value = cookie.slice(prefix.length)

	try {
		const decoded = decodeURIComponent(value)

		return decoded.trim().length > 0 ? decoded : null
	} catch (error: unknown) {
		if (error instanceof URIError) {
			return null
		}

		throw error
	}
}

let csrfPromise: Promise<void> | null = null

export function ensureCsrfCookie(): Promise<void> {
	if (csrfPromise) {
		return csrfPromise
	}

	if (readCookie(CSRF_COOKIE_NAME)) {
		return Promise.resolve()
	}

	const promise: Promise<void> = axios
		.get(`${API_URL}/api/auth/frontend/csrf-cookie-token`, {
			withCredentials: true,
			timeout: AUTH_TIMEOUT_MS,
		})
		.then(() => undefined)
		.finally(() => {
			if (csrfPromise === promise) {
				csrfPromise = null
			}
		})

	csrfPromise = promise

	return promise
}

// Shared refresh request

let refreshPromise: Promise<TokenResponse> | null = null

async function requestRefresh(version: number): Promise<TokenResponse> {
	try {
		await ensureCsrfCookie()

		if (!canRefreshSession(version)) {
			throw new CanceledError('Authentication session changed')
		}

		const csrfToken = readCookie(CSRF_COOKIE_NAME)

		const { data } = await axios.post<TokenResponse>(
			`${API_URL}${REFRESH_ENDPOINT}`,
			{},
			{
				withCredentials: true,
				timeout: AUTH_TIMEOUT_MS,
				headers: csrfToken ? { [CSRF_HEADER_NAME]: csrfToken } : undefined,
			}
		)

		if (!canRefreshSession(version)) {
			throw new CanceledError('Authentication session changed')
		}

		applySession(data?.accessToken)

		return data
	} catch (error: unknown) {
		expireSession(version)

		throw error
	}
}

export function refreshAccessToken(): Promise<TokenResponse> {
	const version = getSessionVersion()

	if (!canRefreshSession(version)) {
		return Promise.reject(new CanceledError('Session refresh is unavailable'))
	}

	if (refreshPromise) {
		return refreshPromise
	}

	const promise: Promise<TokenResponse> = requestRefresh(version).finally(
		() => {
			if (refreshPromise === promise) {
				refreshPromise = null
			}
		}
	)

	refreshPromise = promise

	return promise
}

export async function waitForPendingRefresh(): Promise<void> {
	const pending = refreshPromise

	if (!pending) return

	try {
		await pending
	} catch {
		// An invalidated refresh must settle before
		// starting a new authentication operation.
	}
}

function waitForRefresh(
	promise: Promise<TokenResponse>,
	signal?: InternalAxiosRequestConfig['signal']
): Promise<TokenResponse> {
	if (!signal) return promise

	return new Promise<TokenResponse>((resolve, reject) => {
		const cleanup = () => {
			signal.removeEventListener?.('abort', handleAbort)
		}

		const handleAbort = () => {
			cleanup()
			reject(new CanceledError())
		}

		promise.then(
			(data) => {
				cleanup()
				resolve(data)
			},
			(error: unknown) => {
				cleanup()
				reject(error)
			}
		)

		if (signal.aborted) {
			handleAbort()
			return
		}

		signal.addEventListener?.('abort', handleAbort, {
			once: true,
		})
	})
}

// Request interceptor

http.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
	const request = config as SessionRequestConfig

	if (
		request._sessionVersion !== undefined &&
		!isSessionCurrent(request._sessionVersion)
	) {
		throw new CanceledError('Authentication session changed')
	}

	if (
		isAuthTransitionActive() &&
		!AUTH_TRANSITION_ENDPOINTS.has(request.url ?? '')
	) {
		throw new CanceledError('Authentication operation in progress')
	}

	const version = getSessionVersion()

	request._sessionVersion = version

	const method = (request.method ?? 'get').toLowerCase()

	const requiresCsrf =
		method !== 'get' && method !== 'head' && method !== 'options'

	if (requiresCsrf) {
		await ensureCsrfCookie()
	}

	if (request.signal?.aborted || !isSessionCurrent(version)) {
		throw new CanceledError('Request is no longer active')
	}

	const token = useAuthStore.getState().accessToken

	if (token) {
		request.headers.Authorization = `Bearer ${token}`
	} else {
		request.headers.delete('Authorization')
	}

	request.headers.delete(CSRF_HEADER_NAME)

	if (requiresCsrf) {
		const csrfToken = readCookie(CSRF_COOKIE_NAME)

		if (csrfToken) {
			request.headers[CSRF_HEADER_NAME] = csrfToken
		}
	}

	return request
})

// Response interceptor

http.interceptors.response.use(
	(response) => {
		const request = response.config as SessionRequestConfig

		if (
			request._sessionVersion !== undefined &&
			!isSessionCurrent(request._sessionVersion)
		) {
			throw new CanceledError('Authentication session changed')
		}

		return response
	},

	async (error: AxiosError) => {
		const original = error.config as SessionRequestConfig | undefined

		if (!original) {
			return Promise.reject(error)
		}

		const version = original._sessionVersion

		if (version !== undefined && !isSessionCurrent(version)) {
			return Promise.reject(
				new CanceledError('Authentication session changed')
			)
		}

		if (error.response?.status !== 401 || original._retry) {
			return Promise.reject(error)
		}

		if (original.signal?.aborted) {
			return Promise.reject(new CanceledError())
		}

		if (AUTH_ENDPOINTS_WITHOUT_REFRESH.has(original.url ?? '')) {
			return Promise.reject(error)
		}

		if (version === undefined || !canRefreshSession(version)) {
			return Promise.reject(error)
		}

		const currentToken = useAuthStore.getState().accessToken

		if (!currentToken) {
			return Promise.reject(error)
		}

		original._retry = true

		const requestAuthorization = original.headers.get('Authorization')

		// A different request may have already refreshed the token.
		if (requestAuthorization !== `Bearer ${currentToken}`) {
			original.headers.Authorization = `Bearer ${currentToken}`

			return http(original)
		}

		await waitForRefresh(refreshAccessToken(), original.signal)

		if (original.signal?.aborted || !canRefreshSession(version)) {
			throw new CanceledError('Request is no longer active')
		}

		const refreshedToken = useAuthStore.getState().accessToken

		if (!refreshedToken) {
			throw new CanceledError('Authentication session expired')
		}

		original.headers.Authorization = `Bearer ${refreshedToken}`

		return http(original)
	}
)
