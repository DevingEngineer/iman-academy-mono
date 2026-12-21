'use client'

import { fetchCourses } from '@/src/lib/auth-api'
import { CourseCard } from '@/src/modules/my-courses/components/course-card/CourseCard'
import { Course } from '@/src/modules/my-courses/types'
import { useAuth } from '@/src/providers/AuthProvider'
import { useEffect, useState } from 'react'

type CoursesResult = {
	courses: Course[]
	error: string | null
}

const AuthenticatedCoursesList = () => {
	const [result, setResult] = useState<CoursesResult | null>(null)

	useEffect(() => {
		let cancelled = false

		fetchCourses()
			.then((data) => {
				if (cancelled) return

				setResult({
					courses: data.map((course) => ({
						id: course.id,
						title: course.title,
						subtitle: course.description ?? '',
						isCompleted: null,
						completedLessons: null,
						totalLessons: null,
						modulesCount: Number(course.modulesCount),
						thumbnailUrl: course.thumbnailUrl,
						level: course.level,
						tags: course.tags,
						progress: null,
						isCatalog: true,
					})),
					error: null,
				})
			})
			.catch(() => {
				if (cancelled) return

				setResult({
					courses: [],
					error: 'Не удалось загрузить курсы.',
				})
			})

		return () => {
			cancelled = true
		}
	}, [])

	if (result === null) {
		return <CoursesListSkeleton />
	}

	if (result.error) {
		return (
			<p className='pt-8 text-secondary_text' role='alert'>
				{result.error}
			</p>
		)
	}

	if (result.courses.length === 0) {
		return (
			<p className='pt-8 text-secondary_text'>Курсы пока не добавлены.</p>
		)
	}

	return (
		<div className='pt-8'>
			{result.courses.map((course) => (
				<CourseCard {...course} key={course.id} />
			))}
		</div>
	)
}

const CoursesListSkeleton = () => (
	<div
		className='pt-8 space-y-4 animate-pulse'
		aria-busy={true}
		aria-label='Загрузка курсов'
	>
		<div className='h-36 rounded-2xl bg-gray-100' />
		<div className='h-36 rounded-2xl bg-gray-100' />
	</div>
)

export const AllCoursesList = () => {
	const { user, isLoading, isAuthenticated } = useAuth()

	if (isLoading) {
		return <CoursesListSkeleton />
	}

	if (!isAuthenticated || !user) {
		return (
			<div className='pt-8 text-center'>
				<p className='text-secondary_text'>
					Войдите в аккаунт, чтобы просматривать список курсов.
				</p>
			</div>
		)
	}

	return <AuthenticatedCoursesList key={user.id} />
}
