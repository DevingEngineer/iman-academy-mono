'use client'

import { Button } from '@/src/components/ui/Button'
import {
	DropdownMenu,
	type DropdownMenuItem,
} from '@/src/components/ui/DropdownMenu'
import { cn } from '@/src/lib/cn'
import type { ComponentProps } from 'react'
import { useId } from 'react'
import type { Module, SubModule } from '../../types/course-types'
import { CourseLessonItem } from './CourseLessonItem'

type LessonActions = Pick<
	ComponentProps<typeof CourseLessonItem>,
	'editHref' | 'onRename' | 'onMoveUp' | 'onMoveDown' | 'onDelete'
>

type CourseModuleCardProps = {
	module: Module
	number: number
	isExpanded: boolean
	onToggle: () => void
	onEdit?: () => void
	onMoveUp?: () => void
	onMoveDown?: () => void
	onDelete?: () => void
	onAddLesson?: () => void
	getLessonActions?: (lesson: SubModule, index: number) => LessonActions
	hasContentDetails?: boolean
	disabled?: boolean
}

const ICON_PROPS = {
	viewBox: '0 0 24 24',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.7,
	strokeLinecap: 'round',
	strokeLinejoin: 'round',
	'aria-hidden': true,
} as const

const pluralRules = new Intl.PluralRules('ru-RU')

const formatLessonsCount = (count: number): string => {
	const category = pluralRules.select(count)

	const label =
		category === 'one' ? 'урок' : category === 'few' ? 'урока' : 'уроков'

	return `${count} ${label}`
}

export const CourseModuleCard = ({
	module,
	number,
	isExpanded,
	onToggle,
	onEdit,
	onMoveUp,
	onMoveDown,
	onDelete,
	onAddLesson,
	getLessonActions,
	hasContentDetails = false,
	disabled = false,
}: CourseModuleCardProps) => {
	const contentId = useId()

	const lessons = [...module.subModules].sort((a, b) => a.order - b.order)

	const lessonCount = lessons.length

	const menuItems: DropdownMenuItem[] = []

	if (onEdit) {
		menuItems.push({
			id: 'edit',
			label: 'Редактировать модуль',
			onClick: onEdit,
			icon: (
				<svg {...ICON_PROPS}>
					<path d='m16 4 4 4' />
					<path d='M4 20l4.5-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L4 20Z' />
				</svg>
			),
		})
	}

	if (onMoveUp) {
		menuItems.push({
			id: 'move-up',
			label: 'Переместить вверх',
			onClick: onMoveUp,
			icon: (
				<svg {...ICON_PROPS}>
					<path d='M12 19V5m-6 6 6-6 6 6' />
				</svg>
			),
		})
	}

	if (onMoveDown) {
		menuItems.push({
			id: 'move-down',
			label: 'Переместить вниз',
			onClick: onMoveDown,
			icon: (
				<svg {...ICON_PROPS}>
					<path d='M12 5v14m-6-6 6 6 6-6' />
				</svg>
			),
		})
	}

	if (onDelete) {
		menuItems.push({
			id: 'delete',
			label: 'Удалить модуль',
			color: 'danger',
			onClick: onDelete,
			icon: (
				<svg {...ICON_PROPS}>
					<path d='M3 6h18M9 6V3h6v3' />
					<path d='m5 6 1 15h12l1-15' />
					<path d='M10 10v7M14 10v7' />
				</svg>
			),
		})
	}

	return (
		<li className='min-w-0 rounded-lg border border-[#E2E5EA] bg-color_bg_white'>
			<div className='flex min-w-0 items-center gap-2 p-4 w650:p-3'>
				<h3 className='min-w-0 flex-1'>
					<button
						type='button'
						aria-expanded={isExpanded}
						aria-controls={contentId}
						onClick={onToggle}
						className='flex w-full min-w-0 items-center gap-3 rounded-md text-left focus-visible:outline-2 focus-visible:outline-color_brand_primary'
					>
						<span
							aria-hidden='true'
							className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EDF2FA] font-semibold tabular-nums text-color_brand_primary'
						>
							{number}
						</span>

						<span className='min-w-0 flex-1 space-y-1'>
							<span className='block break-words text-sm font-semibold text-color_text_primary'>
								{module.title}
							</span>

							<span className='caption block text-color_text_secondary'>
								{formatLessonsCount(lessonCount)}
							</span>
						</span>
					</button>
				</h3>

				{menuItems.length > 0 && (
					<DropdownMenu
						items={menuItems}
						disabled={disabled}
						ariaLabel={`Действия модуля ${module.title}`}
					/>
				)}

				<button
					type='button'
					aria-expanded={isExpanded}
					aria-controls={contentId}
					aria-label={
						isExpanded
							? `Свернуть модуль ${module.title}`
							: `Раскрыть модуль ${module.title}`
					}
					onClick={onToggle}
					className='flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-color_text_secondary transition-colors hover:bg-color_bg_gray focus-visible:outline-2 focus-visible:outline-color_brand_primary'
				>
					<svg
						{...ICON_PROPS}
						className={cn(
							'h-5 w-5 transition-transform motion-reduce:transition-none',
							isExpanded && 'rotate-180'
						)}
					>
						<path d='m6 9 6 6 6-6' />
					</svg>
				</button>
			</div>

			<div
				id={contentId}
				hidden={!isExpanded}
				className='space-y-3 border-t border-[#E5E7EB] px-4 pb-4 pt-2 w650:px-3 w650:pb-3'
			>
				{isExpanded && (
					<>
						{lessonCount > 0 ? (
							<ol className='divide-y divide-[#F0F0F0]'>
								{lessons.map((lesson, index) => (
									<CourseLessonItem
										key={lesson.id}
										lesson={lesson}
										number={`${number}.${index + 1}`}
										hasContentDetails={hasContentDetails}
										disabled={disabled}
										{...getLessonActions?.(lesson, index)}
									/>
								))}
							</ol>
						) : (
							<div className='py-5 text-center'>
								<p className='supporting text-color_text_secondary'>
									В этом модуле пока нет уроков.
								</p>
							</div>
						)}

						<Button
							type='button'
							variant='outlined'
							disabled={disabled || !onAddLesson}
							onClick={onAddLesson}
							className='w-full border-dashed border-[#CBD5E1] !text-color_brand_primary hover:bg-[#EDF2FA]'
						>
							<svg {...ICON_PROPS} className='h-4 w-4 shrink-0'>
								<path d='M12 5v14M5 12h14' />
							</svg>
							Добавить урок
						</Button>
					</>
				)}
			</div>
		</li>
	)
}
