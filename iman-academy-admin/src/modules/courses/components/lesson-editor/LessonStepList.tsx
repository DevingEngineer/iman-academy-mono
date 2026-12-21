import { cn } from '@/src/lib/cn'
import type { Step } from '../../types/course-types'
import { LESSON_STEP_CONFIG, LessonStepIcon } from './shared/lesson-step.config'

type LessonStepListProps = {
	steps: readonly Step[]
	selectedStepIndex: number
	onSelectStep: (index: number) => void
	disabled?: boolean
}

export const LessonStepList = ({
	steps,
	selectedStepIndex,
	onSelectStep,
	disabled = false,
}: LessonStepListProps) => (
	<section
		aria-label='Содержание урока'
		className='min-w-0 space-y-3 rounded-lg border border-color_border_light bg-color_bg_white p-4'
	>
		<div className='space-y-1 border-b border-color_border_light pb-3'>
			<h3 className='text-base font-semibold text-color_text_primary'>
				Содержание урока
			</h3>

			<p className='caption text-color_text_secondary'>
				Выберите элемент для редактирования
			</p>
		</div>

		{steps.length === 0 ? (
			<div className='flex flex-col items-center gap-2 py-5 text-center'>
				<span className='flex h-10 w-10 items-center justify-center rounded-md bg-[#EDF2FA] text-color_brand_primary'>
					<LessonStepIcon type='Content' />
				</span>

				<p className='text-sm font-medium text-color_text_primary'>
					Пока нет содержимого
				</p>

				<p className='caption text-color_text_secondary'>
					Добавьте видео, учебный материал или тест.
				</p>
			</div>
		) : (
			<ol className='space-y-2'>
				{steps.map((step, index) => {
					const isActive = index === selectedStepIndex
					const { label } = LESSON_STEP_CONFIG[step.stepType]

					return (
						<li key={step.id}>
							<button
								type='button'
								disabled={disabled}
								aria-current={isActive ? 'step' : undefined}
								onClick={() => onSelectStep(index)}
								className={cn(
									'flex w-full min-w-0 items-center gap-3 rounded-md border p-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-not-allowed disabled:opacity-60',
									isActive
										? 'border-[#C5D5ED] bg-[#EDF2FA]'
										: 'border-color_border_light enabled:hover:bg-color_bg_gray'
								)}
							>
								<span
									className={cn(
										'flex h-9 w-9 shrink-0 items-center justify-center rounded-md',
										isActive
											? 'bg-[#DCE6F7] text-color_brand_primary'
											: 'bg-color_bg_gray text-color_text_secondary'
									)}
								>
									<LessonStepIcon type={step.stepType} />
								</span>

								<span className='min-w-0 flex-1 space-y-0.5'>
									<span
										className={cn(
											'block break-words text-sm font-medium',
											isActive
												? 'text-color_brand_primary'
												: 'text-color_text_primary'
										)}
									>
										{index + 1}. {step.title.trim() || label}
									</span>

									<span className='caption block text-color_text_secondary'>
										{label}
									</span>
								</span>

								<svg
									viewBox='0 0 24 24'
									fill='none'
									stroke='currentColor'
									strokeWidth='1.7'
									strokeLinecap='round'
									strokeLinejoin='round'
									aria-hidden='true'
									className={cn(
										'h-4 w-4 shrink-0',
										isActive
											? 'text-color_brand_primary'
											: 'text-color_text_secondary'
									)}
								>
									<path d='m9 18 6-6-6-6' />
								</svg>
							</button>
						</li>
					)
				})}
			</ol>
		)}
	</section>
)
