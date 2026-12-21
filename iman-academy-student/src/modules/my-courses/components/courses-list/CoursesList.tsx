'use client'

import { Link } from '@/src/i18n/navigation'
import { useAuth } from '@/src/providers/AuthProvider'
import { useMyCourses } from '../../providers/MyCoursesProvider'
import { Course } from '../../types'
import { CourseCard } from '../course-card/CourseCard'

export const CoursesList = () => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth()

	const { courses, isLoading, error, refetch } = useMyCourses()

	if (isAuthLoading || isLoading) {
		return <p className='pt-8 text-secondary_text'>Загрузка курсов...</p>
	}

	if (!isAuthenticated) {
		return (
			<div className='pt-8 space-y-3 text-center'>
				<p className='text-secondary_text'>
					Войдите в аккаунт, чтобы просматривать свои курсы.
				</p>

				<Link
					href='/login'
					className='body2 font-medium text-primary_brand'
				>
					Войти в аккаунт
				</Link>
			</div>
		)
	}

	if (error) {
		return (
			<div className='pt-8 space-y-3 text-center'>
				<p className='text-secondary_text' role='alert'>
					{error}
				</p>

				<button
					type='button'
					className='body2 font-medium text-primary_brand'
					onClick={refetch}
				>
					Повторить попытку
				</button>
			</div>
		)
	}

	if (courses.length === 0) {
		return (
			<p className='pt-8 text-secondary_text'>
				У вас пока нет доступных курсов.
			</p>
		)
	}

	const courseCards: Course[] = courses.map((course) => ({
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
	}))

	return (
		<div className='pt-8'>
			{courseCards.map((course) => (
				<CourseCard {...course} key={course.id} />
			))}
		</div>
	)
}
