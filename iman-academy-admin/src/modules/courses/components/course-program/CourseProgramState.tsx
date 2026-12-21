import { PlusIcon } from '@/src/components/icons/PlusIcon'
import { Button } from '@/src/components/ui/Button'
import type { ReactNode } from 'react'

type ProgramStateLayoutProps = {
	icon: ReactNode
	title: string
	description: string
	action?: ReactNode
	isError?: boolean
}

type CourseProgramEmptyStateProps = {
	onAddModule?: () => void
}

type CourseProgramErrorStateProps = {
	onRetry?: () => void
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

const SKELETON_COUNT = 3

const ProgramStateLayout = ({
	icon,
	title,
	description,
	action,
	isError = false,
}: ProgramStateLayoutProps) => (
	<div className='flex min-w-0 flex-col items-center gap-3 rounded-lg border border-color_border_light bg-color_bg_white px-5 py-12 text-center w650:py-8'>
		{icon}

		<div role={isError ? 'alert' : undefined} className='space-y-2'>
			<h3 className='body-medium text-color_text_primary'>{title}</h3>

			<p className='supporting max-w-sm text-color_text_secondary'>
				{description}
			</p>
		</div>

		{action && <div className='mt-2'>{action}</div>}
	</div>
)

export const CourseProgramEmptyState = ({
	onAddModule,
}: CourseProgramEmptyStateProps) => (
	<ProgramStateLayout
		title='Программа курса пока пуста'
		description='Добавьте первый модуль, чтобы организовать уроки и учебные материалы курса.'
		icon={
			<div className='flex h-16 w-16 items-center justify-center rounded-xl bg-color_brand_primary/10 text-color_brand_primary'>
				<svg {...ICON_PROPS} className='h-8 w-8'>
					<path d='m12 2 10 5-10 5L2 7l10-5Z' />
					<path d='m2 12 10 5 10-5' />
					<path d='m2 17 10 5 10-5' />
				</svg>
			</div>
		}
		action={
			<Button type='button' onClick={onAddModule} disabled={!onAddModule}>
				<PlusIcon className='h-5 w-5' />
				Добавить первый модуль
			</Button>
		}
	/>
)

export const CourseProgramLoadingState = () => (
	<div
		role='status'
		aria-busy='true'
		aria-label='Загрузка программы курса'
		className='space-y-3'
	>
		{Array.from({ length: SKELETON_COUNT }, (_, index) => (
			<div
				key={index}
				aria-hidden='true'
				className='rounded-lg border border-color_border_light bg-color_bg_white p-4'
			>
				<div className='flex items-center gap-3 motion-safe:animate-pulse'>
					<div className='h-10 w-10 shrink-0 rounded-lg bg-color_bg_gray' />

					<div className='min-w-0 flex-1 space-y-2'>
						<div className='h-4 w-2/3 rounded bg-color_bg_gray' />

						<div className='h-3 w-20 rounded bg-color_bg_gray' />
					</div>

					<div className='h-5 w-5 shrink-0 rounded bg-color_bg_gray' />

					<div className='h-5 w-5 shrink-0 rounded bg-color_bg_gray' />
				</div>
			</div>
		))}
	</div>
)

export const CourseProgramErrorState = ({
	onRetry,
}: CourseProgramErrorStateProps) => (
	<ProgramStateLayout
		isError
		title='Не удалось загрузить программу'
		description='Информация о модулях и уроках временно недоступна. Попробуйте загрузить программу повторно.'
		icon={
			<div className='flex h-16 w-16 items-center justify-center rounded-xl bg-color_system_red/10 text-color_system_red'>
				<svg {...ICON_PROPS} className='h-8 w-8'>
					<circle cx='12' cy='12' r='10' />
					<path d='M12 8v4' />
					<path d='M12 16h.01' />
				</svg>
			</div>
		}
		action={
			onRetry && (
				<Button type='button' variant='outlined' onClick={onRetry}>
					<svg {...ICON_PROPS} className='h-4 w-4'>
						<path d='M20 7v5h-5M4 17v-5h5' />
						<path d='M6 8a7 7 0 0 1 11.5-2.5L20 12M4 12l2.5 6.5A7 7 0 0 0 18 16' />
					</svg>
					Повторить загрузку
				</Button>
			)
		}
	/>
)
