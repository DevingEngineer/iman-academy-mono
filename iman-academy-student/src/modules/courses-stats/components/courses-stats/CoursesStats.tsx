'use client'

import { useMyCourses } from '@/src/modules/my-courses/providers/MyCoursesProvider'
import { useAuth } from '@/src/providers/AuthProvider'
import { CompletedIcon } from '../../icons/CompletedIcon'
import { CourseIcon } from '../../icons/CourseIcon'
import { InProgressIcon } from '../../icons/InProgressIcon'
import { CoursesStatCard } from '../courses-stat-card/CoursesStatCard'

export const CoursesStats = () => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth()

	const { courses, learning, isLoading, error } = useMyCourses()

	if (!isAuthLoading && !isAuthenticated) return null

	const isDataUnavailable = isAuthLoading || isLoading || Boolean(error)

	const coursesCount = isDataUnavailable
		? '—'
		: learning?.summary.coursesCount ?? courses.length

	const inProgressCourses = isDataUnavailable
		? '—'
		: learning?.summary.inProgressCourses ?? '—'

	const completedCourses = isDataUnavailable
		? '—'
		: learning?.summary.completedCourses ?? '—'

	return (
		<section
			aria-label='Показатели обучения'
			className='py-8 grid grid-cols-3 gap-6 w750:py-6 w750:grid-cols-2 w450:py-4 w450:grid-cols-3 w450:gap-2'
		>
			<CoursesStatCard
				title='Мои курсы'
				icon={CourseIcon}
				value={coursesCount}
				href='/my-courses'
			/>

			<CoursesStatCard
				title='В процессе'
				icon={InProgressIcon}
				value={inProgressCourses}
			/>

			<CoursesStatCard
				title='Завершено'
				icon={CompletedIcon}
				value={completedCourses}
			/>
		</section>
	)
}
