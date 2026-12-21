'use client'

import { createContext, type ReactNode, useContext, useMemo } from 'react'
import { useCourse } from '../hooks/useCourses'

type CourseContextValue = ReturnType<typeof useCourse>

type CourseProviderProps = {
	children: ReactNode
	courseSlug: string
}

const CourseContext = createContext<CourseContextValue | null>(null)

export const CourseProvider = ({
	children,
	courseSlug,
}: CourseProviderProps) => {
	const { course, loading, error, refresh } = useCourse(courseSlug)

	const value = useMemo<CourseContextValue>(
		() => ({
			course,
			loading,
			error,
			refresh,
		}),
		[course, loading, error, refresh]
	)

	return (
		<CourseContext.Provider value={value}>{children}</CourseContext.Provider>
	)
}

export const useCourseContext = (): CourseContextValue => {
	const context = useContext(CourseContext)

	if (!context) {
		throw new Error('useCourseContext must be used within CourseProvider')
	}

	return context
}
