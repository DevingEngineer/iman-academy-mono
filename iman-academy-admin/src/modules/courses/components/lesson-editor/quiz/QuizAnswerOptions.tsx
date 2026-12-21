import { Button } from '@/src/components/ui/Button'
import { Checkbox } from '@/src/components/ui/Checkbox'
import { Input } from '@/src/components/ui/Input'
import { cn } from '@/src/lib/cn'
import type { QuizQuestion } from '../../../types/course-types'
import type { QuestionAnswerHandlers } from '../../../types/lesson-editor.types'

type QuizAnswerOptionsProps = QuestionAnswerHandlers & {
	question: QuizQuestion
	disabled?: boolean
}

export const QuizAnswerOptions = ({
	question,
	onOptionChange,
	onCorrectChange,
	onAddOption,
	onRemoveOption,
	onCorrectAnswerChange,
	disabled = false,
}: QuizAnswerOptionsProps) => {
	const isMultiple = question.type === 'multi-choice'
	const isTrueFalse = question.type === 'true-false'

	if (question.type === 'short-answer') {
		return (
			<div className='min-w-0 border-t border-color_border_light pt-4'>
				<Input
					label='Правильный ответ'
					value={question.correctAnswer ?? ''}
					placeholder='Введите правильный ответ'
					disabled={disabled}
					onChange={(event) => onCorrectAnswerChange(event.target.value)}
				/>
			</div>
		)
	}

	return (
		<fieldset className='min-w-0 space-y-3 border-t border-color_border_light pt-4'>
			<legend className='sr-only'>Варианты ответа</legend>

			<div className='space-y-1'>
				<h4 className='text-sm font-semibold text-color_text_primary'>
					Варианты ответа
				</h4>

				<p className='caption text-color_text_secondary'>
					{isMultiple
						? 'Отметьте все правильные варианты.'
						: 'Отметьте один правильный вариант.'}
				</p>
			</div>

			<ol className='space-y-2'>
				{(question.options ?? []).map((option, index) => {
					const isCorrect = (question.correctOptionIds ?? []).includes(
						option.id
					)

					const accessibleLabel = `Правильный вариант ${index + 1}`

					return (
						<li
							key={option.id}
							className={cn(
								'flex min-w-0 items-center gap-3 rounded-md border p-3',
								isCorrect
									? 'border-[#86C69E] bg-[#F0FDF4]'
									: 'border-color_border_light bg-color_bg_white'
							)}
						>
							{isMultiple ? (
								<Checkbox
									checked={isCorrect}
									ariaLabel={accessibleLabel}
									disabled={disabled}
									className='accent-[#16A34A]'
									onChange={(checked) =>
										onCorrectChange(option.id, checked)
									}
								/>
							) : (
								<input
									type='radio'
									name={question.id}
									checked={isCorrect}
									aria-label={accessibleLabel}
									disabled={disabled}
									className='h-5 w-5 shrink-0 cursor-pointer accent-[#16A34A] focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-not-allowed'
									onChange={(event) =>
										onCorrectChange(option.id, event.target.checked)
									}
								/>
							)}

							<div className='min-w-0 flex-1 space-y-1'>
								<Input
									aria-label={`Вариант ответа ${index + 1}`}
									value={option.text}
									placeholder={`Вариант ${index + 1}`}
									disabled={disabled || isTrueFalse}
									className='w-full min-w-0 bg-color_bg_white'
									onChange={(event) =>
										onOptionChange(option.id, event.target.value)
									}
								/>

								{isCorrect && (
									<p className='caption font-medium text-[#15803D]'>
										Правильный ответ
									</p>
								)}
							</div>

							{!isTrueFalse && (
								<button
									type='button'
									aria-label={`Удалить вариант ${index + 1}`}
									disabled={disabled}
									onClick={() => onRemoveOption(option.id)}
									className='flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-color_text_secondary transition-colors hover:bg-color_system_red/10 hover:text-color_system_red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-not-allowed disabled:opacity-50'
								>
									<svg
										viewBox='0 0 24 24'
										fill='none'
										stroke='currentColor'
										strokeWidth='1.7'
										strokeLinecap='round'
										aria-hidden='true'
										className='h-4 w-4'
									>
										<path d='m6 6 12 12M18 6 6 18' />
									</svg>
								</button>
							)}
						</li>
					)
				})}
			</ol>

			{!isTrueFalse && (
				<Button
					type='button'
					size='sm'
					variant='outlined'
					disabled={disabled}
					onClick={onAddOption}
					className='w-full border-dashed'
				>
					<svg
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.7'
						strokeLinecap='round'
						aria-hidden='true'
						className='h-4 w-4 shrink-0'
					>
						<path d='M12 5v14M5 12h14' />
					</svg>
					Добавить вариант
				</Button>
			)}
		</fieldset>
	)
}
