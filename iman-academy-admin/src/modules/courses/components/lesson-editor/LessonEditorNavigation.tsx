'use client'

import { cn } from '@/src/lib/cn'
import { useRouter } from 'next/navigation'
import type { Course } from '../../types/course-types'

type LessonEditorNavigationProps = {
	course: Pick<Course, 'modules'>
	activeSubmoduleId: string
	hasUnsavedChanges: boolean
	onDiscardDraft: () => void
	disabled?: boolean
}

export const LessonEditorNavigation = ({
	course,
	activeSubmoduleId,
	hasUnsavedChanges,
	onDiscardDraft,
	disabled = false,
}: LessonEditorNavigationProps) => {
	const router = useRouter()

	const modules = [...course.modules].sort(
		(first, second) => first.order - second.order
	)

	const navigateTo = (lessonId: string) => {
		if (disabled || lessonId === activeSubmoduleId) return

		if (
			hasUnsavedChanges &&
			!window.confirm(
				'Несохранённые изменения будут потеряны. Перейти к другому уроку?'
			)
		) {
			return
		}

		if (hasUnsavedChanges) {
			onDiscardDraft()
		}

		router.push(`/courses/edit-lesson/${lessonId}/step/1`)
	}

	return (
		<section
			aria-label='Программа курса'
			className='w-full min-w-0 rounded-lg border border-color_border_light bg-color_bg_white p-4'
		>
			<div className='space-y-1 border-b border-color_border_light pb-3'>
				<h2 className='text-base font-semibold text-color_text_primary'>
					Программа курса
				</h2>

				<p className='caption text-color_text_secondary'>
					Навигация по урокам
				</p>
			</div>

			<nav aria-label='Навигация по урокам курса' className='mt-3'>
				{modules.length === 0 ? (
					<p className='supporting py-3 text-color_text_secondary'>
						В программе пока нет модулей.
					</p>
				) : (
					<ul className='divide-y divide-color_border_light'>
						{modules.map((courseModule) => {
							const lessons = [...courseModule.subModules].sort(
								(first, second) => first.order - second.order
							)

							return (
								<li
									key={courseModule.id}
									className='space-y-2 py-3 first:pt-0 last:pb-0'
								>
									<div className='flex items-center gap-2'>
										<span className='flex h-7 min-w-7 shrink-0 items-center justify-center rounded-md bg-[#EDF2FA] px-1 text-xs font-semibold text-color_brand_primary'>
											{courseModule.order}
										</span>

										<h3 className='min-w-0 break-words text-sm font-semibold text-color_text_primary'>
											{courseModule.title || 'Модуль'}
										</h3>
									</div>

									{lessons.length === 0 ? (
										<p className='caption px-2 py-1 text-color_text_secondary'>
											Нет уроков
										</p>
									) : (
										<ul className='space-y-1'>
											{lessons.map((lesson) => {
												const isActive =
													lesson.id === activeSubmoduleId

												return (
													<li key={lesson.id}>
														<button
															type='button'
															aria-current={
																isActive ? 'page' : undefined
															}
															disabled={disabled || isActive}
															onClick={() =>
																navigateTo(lesson.id)
															}
															className={cn(
																'flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-default',
																isActive
																	? 'bg-[#EDF2FA] font-medium text-color_brand_primary'
																	: 'text-color_text_secondary enabled:hover:bg-color_bg_gray enabled:hover:text-color_text_primary',
																disabled &&
																	!isActive &&
																	'opacity-50'
															)}
														>
															<svg
																viewBox='0 0 24 24'
																fill='none'
																stroke='currentColor'
																strokeWidth='1.7'
																strokeLinecap='round'
																strokeLinejoin='round'
																aria-hidden='true'
																className='h-4 w-4 shrink-0'
															>
																<path d='M12 7v14' />
																<path d='M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2Z' />
															</svg>

															<span className='min-w-0 flex-1 break-words'>
																{courseModule.order}.
																{lesson.order}{' '}
																{lesson.title || 'Без названия'}
															</span>

															{isActive && (
																<span
																	aria-hidden='true'
																	className='h-1.5 w-1.5 shrink-0 rounded-full bg-color_brand_primary'
																/>
															)}
														</button>
													</li>
												)
											})}
										</ul>
									)}
								</li>
							)
						})}
					</ul>
				)}
			</nav>
		</section>
	)
}
