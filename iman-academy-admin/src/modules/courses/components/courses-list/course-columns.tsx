import type { DataTableColumn } from '@/src/components/data-table/DataTable'
import { RowActions } from '@/src/components/data-table/RowActions'
import { EyeIcon } from '@/src/components/icons/EyeIcon'
import { StatusBadge } from '@/src/components/ui/StatusBadge'
import { formatDate } from '@/src/lib/format-date'
import { formatPrice } from '@/src/lib/format-price'
import { logError } from '@/src/lib/log-error'
import { COURSE_LEVEL_LABELS } from '../../consts/course-levels'
import { COURSE_STATUS_CONFIG } from '../../consts/course-statuses'
import type { Course } from '../../types/course-types'
import { CourseInfoCell } from './CourseInfoCell'

type CourseColumnsOptions = {
	onDeleteClick: (course: Course) => void
}

export const getCourseColumns = ({
	onDeleteClick,
}: CourseColumnsOptions): DataTableColumn<Course>[] => [
	{
		id: 'course',
		header: 'Курс',
		headerClassName: 'min-w-[240px] py-3',
		cellClassName: 'py-3',
		cell: (course) => <CourseInfoCell course={course} />,
	},
	{
		id: 'level',
		header: 'Уровень',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (course) => COURSE_LEVEL_LABELS[course.level] ?? course.level,
	},
	{
		id: 'price',
		header: 'Цена',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3 tabular-nums',
		cell: (course) =>
			course.price > 0 ? (
				<span className='font-medium'>
					{formatPrice(course.price, course.currency)}
				</span>
			) : (
				<span className='text-color_text_secondary'>Бесплатно</span>
			),
	},
	{
		id: 'status',
		header: 'Статус',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (course) => {
			const status =
				COURSE_STATUS_CONFIG[course.status] ?? COURSE_STATUS_CONFIG.draft

			return (
				<StatusBadge variant={status.variant}>{status.label}</StatusBadge>
			)
		},
	},
	{
		id: 'updatedAt',
		header: 'Обновление',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (course) => {
			const createdDate = formatDate(course.createdAt)
			const updatedDate = formatDate(course.updatedAt)

			return (
				<div>
					<p className='supporting font-medium tabular-nums'>
						{updatedDate || '—'}
					</p>

					{createdDate && (
						<p className='caption mt-1 text-color_text_secondary'>
							Создан: {createdDate}
						</p>
					)}
				</div>
			)
		},
	},
	{
		id: 'actions',
		header: 'Действия',
		headerClassName: 'py-3',
		cellClassName: 'py-3',
		cell: (course) => (
			<RowActions
				actions={[
					{
						id: 'edit',
						href: `/courses/${course.id}/content`,
						title: 'Редактировать содержание',
						ariaLabel: `Редактировать содержание курса ${course.title}`,
						children: (
							<svg
								viewBox='0 0 24 24'
								fill='none'
								stroke='currentColor'
								strokeWidth='1.7'
								strokeLinecap='round'
								strokeLinejoin='round'
								aria-hidden='true'
							>
								<path d='m16 4 4 4M4 20l4.5-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L4 20Z' />
								<path d='M12 20h8' />
							</svg>
						),
					},
					{
						id: 'view',
						href: `/courses/${course.id}/description`,
						title: 'Обзор курса',
						ariaLabel: `Обзор курса ${course.title}`,
						children: <EyeIcon />,
					},
					{
						id: 'delete',
						type: 'button',
						color: 'danger',
						title: 'Удалить курс',
						ariaLabel: `Удалить курс ${course.title}`,
						onClick: () => onDeleteClick(course),
						children: (
							<svg
								viewBox='0 0 24 24'
								fill='none'
								stroke='currentColor'
								strokeWidth='1.7'
								strokeLinecap='round'
								strokeLinejoin='round'
								aria-hidden='true'
							>
								<path d='M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7' />
							</svg>
						),
					},
				]}
				menuItems={[
					{
						id: 'settings',
						label: 'Настройки курса',
						onClick: () => {
							window.location.assign(`/courses/${course.id}/settings`)
						},
						icon: (
							<svg
								viewBox='0 0 24 24'
								fill='none'
								stroke='currentColor'
								strokeWidth='1.7'
								strokeLinecap='round'
								strokeLinejoin='round'
								aria-hidden='true'
							>
								<circle cx='12' cy='12' r='3' />
								<path d='M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M19 5l-3 3m-8 8-3 3' />
							</svg>
						),
					},
					{
						id: 'copy-id',
						label: 'Копировать ID курса',
						onClick: () => {
							void navigator.clipboard
								.writeText(course.id)
								.catch((error: unknown) => {
									logError('Failed to copy course ID', error)
								})
						},
						icon: (
							<svg
								viewBox='0 0 24 24'
								fill='none'
								stroke='currentColor'
								strokeWidth='1.7'
								strokeLinecap='round'
								strokeLinejoin='round'
								aria-hidden='true'
							>
								<rect x='8' y='8' width='12' height='12' rx='2' />
								<path d='M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2' />
							</svg>
						),
					},
				]}
				menuLabel={`Дополнительные действия: ${course.title}`}
			/>
		),
	},
]
