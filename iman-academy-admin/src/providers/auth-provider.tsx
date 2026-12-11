'use client'

import { useEffect, useState } from 'react'
import { refreshSession } from '../auth'

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	const [ready, setReady] = useState(false)

	useEffect(() => {
		let active = true

		void refreshSession().finally(() => {
			if (active) {
				setReady(true)
			}
		})

		return () => {
			active = false
		}
	}, [])

	if (!ready) {
		return null
	}

	return <>{children}</>
}

export default AuthProvider
