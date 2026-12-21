'use client'

import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useMemo,
	useRef,
} from 'react'
import {
	canLeavePage,
	type NavigationGuardState,
} from '../lib/navigation-guard'

type NavigationGuardContextValue = {
	setGuardState: (state: NavigationGuardState) => void
	resetGuardState: () => void
	canNavigate: () => boolean
}

const INITIAL_GUARD_STATE: NavigationGuardState = {
	isDirty: false,
	isSaving: false,
}

const NavigationGuardContext =
	createContext<NavigationGuardContextValue | null>(null)

export const NavigationGuardProvider = ({
	children,
}: {
	children: ReactNode
}) => {
	const guardStateRef = useRef<NavigationGuardState>(INITIAL_GUARD_STATE)

	const setGuardState = useCallback((state: NavigationGuardState) => {
		guardStateRef.current = state
	}, [])

	const resetGuardState = useCallback(() => {
		guardStateRef.current = INITIAL_GUARD_STATE
	}, [])

	const canNavigate = useCallback(
		() => canLeavePage(guardStateRef.current),
		[]
	)

	const value = useMemo<NavigationGuardContextValue>(
		() => ({
			setGuardState,
			resetGuardState,
			canNavigate,
		}),
		[setGuardState, resetGuardState, canNavigate]
	)

	return (
		<NavigationGuardContext.Provider value={value}>
			{children}
		</NavigationGuardContext.Provider>
	)
}

export const useNavigationGuard = () => {
	const context = useContext(NavigationGuardContext)

	if (!context) {
		throw new Error(
			'useNavigationGuard must be used within NavigationGuardProvider'
		)
	}

	return context
}
