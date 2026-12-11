import { EyeIcon } from '@/src/components/icons/EyeIcon'
import { Button } from '@/src/components/ui/Button'
import { StatusBadge } from '@/src/components/ui/StatusBadge'
import { getInitials } from '@/src/lib/getInitials'
import { COURSE_LANGUAGE_OPTIONS } from '../../consts/course-languages'
import { COURSE_LEVEL_LABELS } from '../../consts/course-levels'
import { COURSE_STATUS_CONFIG } from '../../consts/course-statuses'
import type { Course } from '../../types/course-types'

type CourseHeaderProps = {
	course: Course
	onPreview?: () => void
	onPublish?: () => void
	onUnpublish?: () => void
	isUpdatingStatus?: boolean
}

export const CourseHeader = ({
	course,
	onPreview,
	onPublish,
	onUnpublish,
	isUpdatingStatus = false,
}: CourseHeaderProps) => {
	const status = COURSE_STATUS_CONFIG[course.status]

	const levelLabel = COURSE_LEVEL_LABELS[course.level]

	const languageLabel =
		COURSE_LANGUAGE_OPTIONS.find((option) => option.value === course.language)
			?.label ?? course.language

	const initials = getInitials(course.title)

	return (
		<header className='flex flex-wrap items-start justify-between gap-5'>
			<div className='flex min-w-0 flex-1 items-start gap-4 w650:flex-col'>
				<div className='aspect-video w-40 shrink-0 overflow-hidden rounded-lg border border-color_border_light bg-color_bg_gray w650:w-full'>
					{course.thumbnailUrl ? (
						// eslint-disable-next-line @next/next/no-img-element
						<img
							src={course.thumbnailUrl}
							alt=''
							className='h-full w-full object-cover'
						/>
					) : (
						<div
							aria-hidden='true'
							className='flex h-full w-full items-center justify-center text-3xl font-semibold text-color_brand_primary'
						>
							{initials}
						</div>
					)}
				</div>

				<div className='min-w-0 space-y-2'>
					<StatusBadge variant={status.variant}>
						{status.label}
					</StatusBadge>

					<h1 className='break-words text-2xl font-semibold text-color_text_primary'>
						{course.title}
					</h1>

					<p className='supporting text-color_text_secondary'>
						{levelLabel} · {languageLabel}
					</p>
				</div>
			</div>

			<div className='flex flex-wrap items-center gap-2 w650:w-full'>
				<Button
					type='button'
					variant='outlined'
					onClick={onPreview}
					disabled={!onPreview}
					className='w650:flex-1'
				>
					<EyeIcon />
					Предпросмотр
				</Button>

				{course.status === 'draft' && (
					<Button
						type='button'
						onClick={onPublish}
						disabled={!onPublish || isUpdatingStatus}
						className='w650:flex-1'
					>
						Опубликовать
					</Button>
				)}

				{course.status === 'published' && (
					<Button
						type='button'
						variant='outlined'
						onClick={onUnpublish}
						disabled={!onUnpublish || isUpdatingStatus}
						className='w650:flex-1'
					>
						Снять с публикации
					</Button>
				)}
			</div>
		</header>
	)
}
