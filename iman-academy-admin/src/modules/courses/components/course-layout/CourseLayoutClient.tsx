'use client'

import Link from 'next/link'
import { useCourseContext } from '../../providers/course-provider'
import { CourseHeader } from './CourseHeader'
import { CourseNavigation } from './CourseNavigation'

type CourseLayoutClientProps = {
	children: React.ReactNode
	courseSlug: string
}

export const CourseLayoutClient = ({
	children,
	courseSlug,
}: CourseLayoutClientProps) => {
	const { course, loading, error } = useCourseContext()

	if (loading && !course) {
		return (
			<div
				role='status'
				className='rounded-lg border border-color_border_light bg-color_bg_white p-8 text-center'
			>
				<p className='supporting text-color_text_secondary'>
					Загрузка курса...
				</p>
			</div>
		)
	}

	if (!course) {
		return (
			<div className='space-y-4 rounded-lg border border-color_border_light bg-color_bg_white p-8 text-center'>
				<div className='space-y-2'>
					<h2 className='body-medium text-color_text_primary'>
						{error ? 'Не удалось загрузить курс' : 'Курс не найден'}
					</h2>

					<p className='supporting text-color_text_secondary'>
						Проверьте ссылку на курс или вернитесь к списку курсов.
					</p>
				</div>

				<Link
					href='/courses'
					className='inline-flex items-center justify-center rounded-lg bg-color_brand_primary px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90'
				>
					Вернуться к списку курсов
				</Link>
			</div>
		)
	}

	return (
		<section className='min-w-0 space-y-5 pb-10'>
			<nav
				aria-label='Хлебные крошки'
				className='supporting flex min-w-0 items-center gap-2 text-color_text_secondary'
			>
				<Link
					href='/courses'
					className='shrink-0 transition-colors hover:text-color_brand_primary'
				>
					Курсы
				</Link>

				<span aria-hidden='true'>/</span>

				<span
					aria-current='page'
					className='truncate text-color_text_primary'
				>
					{course.title}
				</span>
			</nav>

			<div className='min-w-0 space-y-5 rounded-lg border border-color_border_light bg-color_bg_white px-5 pt-5 w650:px-4 w650:pt-4'>
				<CourseHeader course={course} />

				<CourseNavigation courseSlug={courseSlug} />
			</div>

			<div className='min-w-0'>{children}</div>
		</section>
	)
}
