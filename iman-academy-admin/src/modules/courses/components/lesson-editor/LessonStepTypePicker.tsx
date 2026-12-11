import type { StepType } from '../../types/course-types'
import { LESSON_STEP_CONFIG, LessonStepIcon } from './shared/lesson-step.config'

type LessonStepTypePickerProps = {
	onAddStep: (stepType: StepType) => void
	disabled?: boolean
}

const STEP_TYPES: readonly StepType[] = ['Video', 'Content', 'Quiz']

export const LessonStepTypePicker = ({
	onAddStep,
	disabled = false,
}: LessonStepTypePickerProps) => (
	<section
		aria-label='Добавление учебного элемента'
		className='min-w-0 space-y-3 rounded-lg border border-color_border_light bg-color_bg_white p-4'
	>
		<div className='space-y-1'>
			<h3 className='text-base font-semibold text-color_text_primary'>
				Добавить учебный элемент
			</h3>

			<p className='caption text-color_text_secondary'>
				Выберите тип содержимого урока.
			</p>
		</div>

		<div className='grid gap-2 border-t border-color_border_light pt-3'>
			{STEP_TYPES.map((type) => {
				const { label, description } = LESSON_STEP_CONFIG[type]

				return (
					<button
						key={type}
						type='button'
						disabled={disabled}
						onClick={() => onAddStep(type)}
						className='flex w-full min-w-0 items-center gap-3 rounded-md border border-color_border_light p-3 text-left transition-colors hover:border-color_brand_primary/30 hover:bg-[#EDF2FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-not-allowed disabled:opacity-50'
					>
						<span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#EDF2FA] text-color_brand_primary'>
							<LessonStepIcon type={type} />
						</span>

						<span className='min-w-0 flex-1 space-y-0.5'>
							<span className='block text-sm font-medium text-color_brand_primary'>
								{label}
							</span>

							<span className='caption block text-color_text_secondary'>
								{description}
							</span>
						</span>

						<svg
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='1.7'
							strokeLinecap='round'
							aria-hidden='true'
							className='h-4 w-4 shrink-0 text-color_brand_primary'
						>
							<path d='M12 5v14M5 12h14' />
						</svg>
					</button>
				)
			})}
		</div>
	</section>
)
