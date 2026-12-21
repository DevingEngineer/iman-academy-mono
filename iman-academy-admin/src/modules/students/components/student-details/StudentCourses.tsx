import { ProgressBar } from '@/src/components/ui/ProgressBar'
import { normalizeProgress } from '@/src/lib/normalize-progress'
import type { StudentCourseProgress } from '../../types/student-learning.types'

type StudentCoursesProps = {
	courses?: readonly StudentCourseProgress[] | null
}

export const StudentCourses = ({ courses }: StudentCoursesProps) => {
	return (
		<section className='min-w-0 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'>
			<h2 className='headline-table'>Курсы и прогресс</h2>

			{courses == null ? (
				<p className='supporting py-10 text-center text-color_text_secondary'>
					Данные о курсах пока недоступны
				</p>
			) : courses.length === 0 ? (
				<p className='supporting py-10 text-center text-color_text_secondary'>
					У студента пока нет доступных курсов
				</p>
			) : (
				<ul className='mt-4 divide-y divide-color_border_light'>
					{courses.map((course) => {
						const progress = normalizeProgress(course.progressPercent)

						return (
							<li
								key={course.courseId}
								className='min-w-0 space-y-3 py-4 first:pt-0 last:pb-0'
							>
								<h3 className='break-words text-sm font-medium text-color_text_primary'>
									{course.courseTitle || '—'}
								</h3>

								<div className='flex items-center justify-between gap-3'>
									<p className='supporting text-color_text_secondary'>
										Уроки: {course.completedLessons} из{' '}
										{course.totalLessons}
									</p>

									<span className='shrink-0 text-sm font-medium tabular-nums text-color_text_primary'>
										{progress === null ? '—' : `${progress}%`}
									</span>
								</div>

								<ProgressBar
									value={progress}
									ariaLabel={`Прогресс курса ${course.courseTitle}`}
									indicatorClassName='bg-color_brand_primary'
								/>
							</li>
						)
					})}
				</ul>
			)}
		</section>
	)
}
