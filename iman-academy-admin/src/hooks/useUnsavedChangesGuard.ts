'use client'

import { useEffect } from 'react'
import type { NavigationGuardState } from '../lib/navigation-guard'
import { useNavigationGuard } from '../providers/navigation-guard-provider'

export const useUnsavedChangesGuard = ({
	isDirty,
	isSaving,
}: NavigationGuardState) => {
	const { setGuardState, resetGuardState, canNavigate } = useNavigationGuard()

	useEffect(() => {
		setGuardState({
			isDirty,
			isSaving,
		})
	}, [isDirty, isSaving, setGuardState])

	useEffect(() => {
		return () => resetGuardState()
	}, [resetGuardState])

	useEffect(() => {
		if (!isDirty && !isSaving) return

		const handleBeforeUnload = (event: BeforeUnloadEvent) => {
			event.preventDefault()
			event.returnValue = true
		}

		window.addEventListener('beforeunload', handleBeforeUnload)

		return () => {
			window.removeEventListener('beforeunload', handleBeforeUnload)
		}
	}, [isDirty, isSaving])

	return { canNavigate }
}
