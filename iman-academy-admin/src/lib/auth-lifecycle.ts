import { useAuthStore } from '../store/auth'
import { isValidAccessToken } from './access-token'
import { extractEmailAndRole } from './jwt'

type AuthTransition = {
	version: number
	previousRefreshEnabled: boolean
}

let sessionVersion = 0
let transitionActive = false
let refreshEnabled = true

export function getSessionVersion(): number {
	return sessionVersion
}

export function isSessionCurrent(version: number): boolean {
	return sessionVersion === version
}

export function isAuthTransitionActive(): boolean {
	return transitionActive
}

export function canRefreshSession(version: number): boolean {
	return isSessionCurrent(version) && refreshEnabled && !transitionActive
}

export function beginAuthTransition(): AuthTransition {
	if (transitionActive) {
		throw new Error('Authentication operation is already in progress')
	}

	const previousRefreshEnabled = refreshEnabled

	transitionActive = true
	refreshEnabled = false
	sessionVersion += 1

	return {
		version: sessionVersion,
		previousRefreshEnabled,
	}
}

export function finishAuthTransition(
	transition: AuthTransition,
	enableRefresh: boolean
): void {
	if (!isSessionCurrent(transition.version)) return

	refreshEnabled = enableRefresh
	transitionActive = false
}

export function expireSession(version: number): void {
	if (!canRefreshSession(version)) return

	sessionVersion += 1
	refreshEnabled = false

	useAuthStore.getState().clearSession()
}

export function applySession(accessToken: unknown, resetUser = false): void {
	if (!isValidAccessToken(accessToken)) {
		throw new Error('Invalid access token in authentication response')
	}

	const { email, role } = extractEmailAndRole(accessToken)

	useAuthStore.getState().setSession(
		{
			accessToken,
			email,
			role,
		},
		resetUser
	)
}
