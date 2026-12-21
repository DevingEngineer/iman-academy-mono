'use client'

import { buttonBaseStyles, buttonVariantStyles } from '@/src/consts/button'
import { Link } from '@/src/i18n/navigation'
import { cn } from '@/src/lib/cn'
import { useMyCourses } from '@/src/modules/my-courses/providers/MyCoursesProvider'
import Image from 'next/image'
import { selectResumeCourse } from '../../utils/select-resume-course'

export const ContinueLearning = () => {
	const { learning, isLoading, error } = useMyCourses()

	if (isLoading || error || !learning) return null

	const selectedCourse = selectResumeCourse(learning.courses)

	if (!selectedCourse) return null

	const {
		course,
		resume,
		progressPercent,
		completedLessons,
		totalLessons,
		lastActivityAt,
	} = selectedCourse

	const hasStarted = lastActivityAt !== null || completedLessons > 0

	const hasProgress =
		progressPercent !== null &&
		Number.isFinite(progressPercent) &&
		progressPercent >= 0 &&
		progressPercent <= 100

	const actionLabel = hasStarted ? 'Продолжить обучение' : 'Начать обучение'

	const lessonHref =
		`/courses/${encodeURIComponent(course.id)}` +
		`/submodules/${encodeURIComponent(resume.subModuleId)}` +
		`?stepId=${encodeURIComponent(resume.stepId)}`

	return (
		<section className='py-4'>
			<h4 className='h4 pb-4'>{actionLabel}</h4>

			<div className='rounded-[16px] border border-border_devider bg-white p-6 w450:p-4'>
				<div className='flex items-start gap-4 w450:gap-3'>
					<div className='relative size-20 shrink-0 overflow-hidden rounded-xl w450:size-16'>
						{course.thumbnailUrl ? (
							<Image
								src={course.thumbnailUrl}
								alt=''
								fill
								sizes='80px'
								className='object-cover'
							/>
						) : (
							<div className='flex h-full w-full items-center justify-center bg-gradient-to-br from-[#091E3A] via-[#2F80ED] to-[#2D9EE0]'>
								<svg
									width='32'
									height='32'
									viewBox='0 0 24 24'
									fill='none'
									stroke='currentColor'
									strokeWidth='1.5'
									strokeLinecap='round'
									strokeLinejoin='round'
									className='text-white'
									aria-hidden='true'
								>
									<path d='M12 7v14M12 7C9 4 5 4 2 6v14c3-2 7-2 10 1 3-3 7-3 10-1V6c-3-2-7-2-10 1Z' />
								</svg>
							</div>
						)}
					</div>

					<div className='min-w-0 flex-1'>
						<h5 className='body1 font-semibold text-primary_text'>
							{course.title}
						</h5>

						<p className='body2 mt-1 text-secondary_text'>
							{resume.moduleName}
						</p>

						<p className='body2 mt-1 text-primary_text'>
							{resume.subModuleName}
						</p>
					</div>
				</div>

				{hasProgress && (
					<div className='mt-5 w450:mt-4'>
						<div className='mb-2 flex items-center justify-between gap-2 text-xs text-secondary_text'>
							<span>
								Пройдено {completedLessons} из {totalLessons} уроков
							</span>

							<span className='font-semibold text-[#2563EB]'>
								{progressPercent}%
							</span>
						</div>

						<div
							role='progressbar'
							aria-label='Прогресс обучения'
							aria-valuemin={0}
							aria-valuemax={100}
							aria-valuenow={progressPercent}
							className='h-1.5 w-full overflow-hidden rounded-full bg-border_devider'
						>
							<div
								className='h-full rounded-full bg-[#2563EB]'
								style={{
									width: `${progressPercent}%`,
								}}
							/>
						</div>
					</div>
				)}

				<Link
					href={lessonHref}
					className={cn(
						buttonBaseStyles,
						buttonVariantStyles.contained,
						'mt-5 w-full text-sm w450:mt-4'
					)}
				>
					{actionLabel}
				</Link>
			</div>
		</section>
	)
}
