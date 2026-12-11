import { Button } from '@/src/components/ui/Button'
import { FormSection } from '@/src/components/ui/FormSection'
import type { ReactNode } from 'react'
import type { ContentStatus } from '../../types/course-types'

type CourseManagementProps = {
	status: ContentStatus
	onArchive?: () => void
	onRestore?: () => void
	onDelete?: () => void
	disabled?: boolean
}

type ManagementActionProps = {
	title: string
	description: string
	icon: ReactNode
	action: ReactNode
}

const ManagementAction = ({
	title,
	description,
	icon,
	action,
}: ManagementActionProps) => (
	<div className='flex flex-wrap items-center gap-3'>
		{icon}

		<div className='min-w-0 flex-1 space-y-1'>
			<h3 className='body-medium text-color_text_primary'>{title}</h3>

			<p className='supporting text-color_text_secondary'>{description}</p>
		</div>

		<div className='shrink-0 w650:w-full'>{action}</div>
	</div>
)

const ICON_PROPS = {
	viewBox: '0 0 24 24',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.7,
	strokeLinecap: 'round',
	strokeLinejoin: 'round',
	'aria-hidden': true,
	className: 'h-5 w-5',
} as const

export const CourseManagement = ({
	status,
	onArchive,
	onRestore,
	onDelete,
	disabled = false,
}: CourseManagementProps) => {
	const isArchived = status === 'archived'

	const statusAction = isArchived ? onRestore : onArchive

	return (
		<FormSection title='Управление курсом'>
			<ManagementAction
				title={isArchived ? 'Восстановить курс' : 'Архивировать курс'}
				description={
					isArchived
						? 'Восстановить курс из архива.'
						: 'Переместить курс в архив без удаления его содержимого.'
				}
				icon={
					<div
						aria-hidden='true'
						className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-color_bg_gray text-color_text_secondary'
					>
						{isArchived ? (
							<svg {...ICON_PROPS}>
								<path d='M3 12a9 9 0 1 0 3-6.7' />
								<path d='M3 3v6h6' />
								<path d='M12 7v5l3 2' />
							</svg>
						) : (
							<svg {...ICON_PROPS}>
								<rect x='3' y='3' width='18' height='4' rx='1' />
								<path d='M5 7v13h14V7' />
								<path d='M10 11h4' />
							</svg>
						)}
					</div>
				}
				action={
					<Button
						type='button'
						variant='outlined'
						onClick={statusAction}
						disabled={disabled || !statusAction}
						className='w650:w-full'
					>
						{isArchived ? 'Восстановить' : 'Архивировать'}
					</Button>
				}
			/>

			<div className='border-t border-color_border_light pt-5'>
				<ManagementAction
					title='Удалить курс'
					description='Удаление курса может привести к необратимой потере данных.'
					icon={
						<div
							aria-hidden='true'
							className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-color_system_red/10 text-color_system_red'
						>
							<svg {...ICON_PROPS}>
								<path d='M3 6h18' />
								<path d='M9 6V3h6v3' />
								<path d='m5 6 1 15h12l1-15' />
								<path d='M10 10v7M14 10v7' />
							</svg>
						</div>
					}
					action={
						<Button
							type='button'
							variant='outlined'
							color='danger'
							onClick={onDelete}
							disabled={disabled || !onDelete}
							className='w650:w-full'
						>
							Удалить
						</Button>
					}
				/>
			</div>
		</FormSection>
	)
}
