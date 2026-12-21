import { RowActions } from '@/src/components/data-table/RowActions'
import type { DropdownMenuItem } from '@/src/components/ui/DropdownMenu'
import Link from 'next/link'
import type { StepType, SubModule } from '../../types/course-types'

type CourseLessonItemProps = {
	lesson: SubModule
	number: string
	editHref?: string
	hasContentDetails?: boolean
	onRename?: () => void
	onMoveUp?: () => void
	onMoveDown?: () => void
	onDelete?: () => void
	disabled?: boolean
}

const STEP_TYPE_LABELS: Record<StepType, string> = {
	Video: 'Видео',
	Content: 'Материал',
	Quiz: 'Тест',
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

const getLessonContentLabel = (
	lesson: SubModule,
	hasContentDetails: boolean
): string | null => {
	if (!hasContentDetails) return null

	const stepTypes = new Set(lesson.steps.map((step) => step.stepType))

	if (stepTypes.size === 0) {
		return 'Без содержимого'
	}

	return Array.from(stepTypes)
		.map((type) => STEP_TYPE_LABELS[type])
		.join(' · ')
}

export const CourseLessonItem = ({
	lesson,
	number,
	editHref,
	hasContentDetails = false,
	onRename,
	onMoveUp,
	onMoveDown,
	onDelete,
	disabled = false,
}: CourseLessonItemProps) => {
	const contentLabel = getLessonContentLabel(lesson, hasContentDetails)

	const duration = lesson.estimatedDurationMinutes

	const metadata = [
		contentLabel,
		duration !== undefined && duration > 0 ? `${duration} мин.` : null,
	]
		.filter(Boolean)
		.join(' · ')

	const canOpenLesson = Boolean(editHref) && !disabled

	const menuItems: DropdownMenuItem[] = []

	if (onRename) {
		menuItems.push({
			id: 'rename',
			label: 'Название и описание',
			onClick: onRename,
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
			label: 'Удалить урок',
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

	const lessonContent = (
		<>
			<div
				aria-hidden='true'
				className='flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#EDF2FA] text-color_brand_primary'
			>
				<svg {...ICON_PROPS} className='h-5 w-5'>
					<path d='M12 7v14' />
					<path d='M3 4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3Z' />
				</svg>
			</div>

			<div className='min-w-0 flex-1 space-y-1'>
				<p className='break-words text-sm font-medium text-color_text_primary'>
					<span className='mr-1.5 tabular-nums text-color_text_secondary'>
						{number}
					</span>

					{lesson.title}
				</p>

				{metadata && (
					<p className='caption text-color_text_secondary'>{metadata}</p>
				)}
			</div>
		</>
	)

	return (
		<li className='flex min-w-0 items-center gap-2 rounded-md py-2 transition-colors hover:bg-color_bg_gray/30'>
			{canOpenLesson && editHref ? (
				<Link
					href={editHref}
					aria-label={`Открыть содержимое урока ${lesson.title}`}
					className='flex min-w-0 flex-1 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-color_brand_primary'
				>
					{lessonContent}
				</Link>
			) : (
				<div className='flex min-w-0 flex-1 items-center gap-3'>
					{lessonContent}
				</div>
			)}

			{menuItems.length > 0 && (
				<RowActions
					actions={[]}
					menuItems={menuItems}
					menuDisabled={disabled}
					menuLabel={`Действия урока ${lesson.title}`}
				/>
			)}

			{canOpenLesson && editHref && (
				<Link
					href={editHref}
					aria-label={`Открыть урок ${lesson.title}`}
					className='flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-color_brand_primary transition-colors hover:bg-[#EDF2FA] focus-visible:outline-2 focus-visible:outline-color_brand_primary'
				>
					<svg {...ICON_PROPS} className='h-5 w-5'>
						<path d='m9 18 6-6-6-6' />
					</svg>
				</Link>
			)}
		</li>
	)
}
