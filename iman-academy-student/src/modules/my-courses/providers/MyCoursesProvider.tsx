'use client'

import { IS_MOCK_API_ENABLED } from '@/src/config/mock-api'
import { fetchMyCourses, fetchStudentLearning } from '@/src/lib/auth-api'
import { useAuth } from '@/src/providers/AuthProvider'
import type { CourseDto } from '@/src/types/auth'
import type { StudentLearningDto } from '@/src/types/student-learning'
import {
	createContext,
	useContext,
	useEffect,
	useState,
	type ReactNode,
} from 'react'

type MyCoursesContextValue = {
	courses: CourseDto[]
	learning: StudentLearningDto | null
	isLoading: boolean
	error: string | null
	refetch: () => void
}

type MyCoursesResult = {
	courses: CourseDto[]
	learning: StudentLearningDto | null
	error: string | null
}

const MyCoursesContext = createContext<MyCoursesContextValue | null>(null)

const EMPTY_COURSES: CourseDto[] = []

async function loadMyCourses(): Promise<MyCoursesResult> {
	if (IS_MOCK_API_ENABLED) {
		const learning = await fetchStudentLearning()

		return {
			courses: learning.courses.map((enrollment) => enrollment.course),
			learning,
			error: null,
		}
	}

	const courses = await fetchMyCourses()

	return {
		courses,
		learning: null,
		error: null,
	}
}

const AuthenticatedMyCoursesProvider = ({
	children,
}: {
	children: ReactNode
}) => {
	const [result, setResult] = useState<MyCoursesResult | null>(null)

	const [requestVersion, setRequestVersion] = useState(0)

	const refetch = () => {
		setResult(null)
		setRequestVersion((current) => current + 1)
	}

	useEffect(() => {
		let cancelled = false

		loadMyCourses()
			.then((data) => {
				if (!cancelled) {
					setResult(data)
				}
			})
			.catch(() => {
				if (!cancelled) {
					setResult({
						courses: EMPTY_COURSES,
						learning: null,
						error: 'Не удалось загрузить ваши курсы.',
					})
				}
			})

		return () => {
			cancelled = true
		}
	}, [requestVersion])

	return (
		<MyCoursesContext.Provider
			value={{
				courses: result?.courses ?? EMPTY_COURSES,
				learning: result?.learning ?? null,
				isLoading: result === null,
				error: result?.error ?? null,
				refetch,
			}}
		>
			{children}
		</MyCoursesContext.Provider>
	)
}

export const MyCoursesProvider = ({ children }: { children: ReactNode }) => {
	const { user, isLoading, isAuthenticated } = useAuth()

	if (isLoading || !isAuthenticated || !user) {
		return (
			<MyCoursesContext.Provider
				value={{
					courses: EMPTY_COURSES,
					learning: null,
					isLoading,
					error: null,
					refetch: () => {},
				}}
			>
				{children}
			</MyCoursesContext.Provider>
		)
	}

	return (
		<AuthenticatedMyCoursesProvider key={user.id}>
			{children}
		</AuthenticatedMyCoursesProvider>
	)
}

export const useMyCourses = () => {
	const context = useContext(MyCoursesContext)

	if (!context) {
		throw new Error('useMyCourses must be used within MyCoursesProvider')
	}

	return context
}
