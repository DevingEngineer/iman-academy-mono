import { cn } from '@/src/lib/cn'
import type { Step } from '../../types/course-types'
import { LESSON_STEP_CONFIG, LessonStepIcon } from './shared/lesson-step.config'

type LessonStepHeaderProps = {
	step: Pick<Step, 'title' | 'stepType'>
	index: number
	totalSteps: number
	onMoveUp: () => void
	onMoveDown: () => void
	onRemove: () => void
	disabled?: boolean
}

const actionClassName =
	'flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-color_border_light text-color_text_secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-not-allowed disabled:opacity-40'

export const LessonStepHeader = ({
	step,
	index,
	totalSteps,
	onMoveUp,
	onMoveDown,
	onRemove,
	disabled = false,
}: LessonStepHeaderProps) => {
	const { label } = LESSON_STEP_CONFIG[step.stepType]

	const canMoveUp = index > 0
	const canMoveDown = index < totalSteps - 1

	return (
		<header className='flex min-w-0 flex-wrap items-center gap-3 rounded-lg border border-color_border_light bg-color_bg_white p-4'>
			<span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#EDF2FA] text-color_brand_primary'>
				<LessonStepIcon type={step.stepType} />
			</span>

			<div className='min-w-0 flex-1 space-y-1'>
				<h3 className='break-words text-base font-semibold text-color_text_primary'>
					{step.title.trim() || label}
				</h3>

				<p className='caption text-color_text_secondary'>
					Элемент {index + 1} из {totalSteps}
					{' · '}
					{label}
				</p>
			</div>

			<div className='ml-auto flex shrink-0 items-center gap-2'>
				<button
					type='button'
					title='Переместить вверх'
					aria-label='Переместить элемент вверх'
					disabled={disabled || !canMoveUp}
					onClick={onMoveUp}
					className={cn(
						actionClassName,
						'hover:bg-[#EDF2FA] hover:text-color_brand_primary'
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
						className='h-4 w-4'
					>
						<path d='M12 19V5m-7 7 7-7 7 7' />
					</svg>
				</button>

				<button
					type='button'
					title='Переместить вниз'
					aria-label='Переместить элемент вниз'
					disabled={disabled || !canMoveDown}
					onClick={onMoveDown}
					className={cn(
						actionClassName,
						'hover:bg-[#EDF2FA] hover:text-color_brand_primary'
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
						className='h-4 w-4'
					>
						<path d='M12 5v14m-7-7 7 7 7-7' />
					</svg>
				</button>

				<span
					aria-hidden='true'
					className='mx-0.5 h-6 w-px bg-color_border_light'
				/>

				<button
					type='button'
					title='Удалить элемент'
					aria-label='Удалить учебный элемент'
					disabled={disabled}
					onClick={onRemove}
					className={cn(
						actionClassName,
						'border-transparent text-color_system_red hover:bg-color_system_red/10'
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
						className='h-5 w-5'
					>
						<path d='M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 10v6M14 10v6' />
					</svg>
				</button>
			</div>
		</header>
	)
}
