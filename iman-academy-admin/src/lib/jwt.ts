import { isRecord } from './is-record'

function decodeJWT(token: string): Record<string, unknown> | null {
	try {
		const parts = token.split('.')

		if (parts.length !== 3) {
			console.error('Invalid JWT format')
			return null
		}

		const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/')

		const padded = payload + '='.repeat((4 - (payload.length % 4)) % 4)

		const binary = atob(padded)

		const bytes = Uint8Array.from(binary, (character) =>
			character.charCodeAt(0)
		)

		const decoded = new TextDecoder().decode(bytes)
		const parsed: unknown = JSON.parse(decoded)
		return isRecord(parsed) ? parsed : null
	} catch {
		console.error('Failed to decode JWT')
		return null
	}
}

function getStringClaim(...claims: unknown[]): string | null {
	for (const claim of claims) {
		if (typeof claim === 'string' && claim.length > 0) {
			return claim
		}
	}

	return null
}

export function extractEmailAndRole(token: string | null): {
	email: string | null
	role: string | null
} {
	if (!token) {
		return { email: null, role: null }
	}

	const payload = decodeJWT(token)

	if (!payload) {
		return { email: null, role: null }
	}

	const email = getStringClaim(
		payload.email,
		payload[
			'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'
		],
		payload.sub
	)

	const role = getStringClaim(
		payload.role,
		payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'],
		payload.roles
	)

	return { email, role }
}
