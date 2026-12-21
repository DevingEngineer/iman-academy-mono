import { Input } from '@/src/components/ui/Input'
import { Select } from '@/src/components/ui/Select'
import { Textarea } from '@/src/components/ui/Textarea'
import type { QuizQuestion } from '../../../types/course-types'
import type { QuizQuestionHandlers } from '../../../types/lesson-editor.types'
import { QuizAnswerOptions } from './QuizAnswerOptions'

type QuizQuestionEditorProps = QuizQuestionHandlers & {
	question: QuizQuestion
	number: number
	disabled?: boolean
}

const QUESTION_TYPE_LABELS = {
	'single-choice': 'Один правильный ответ',
	'multi-choice': 'Несколько правильных ответов',
	'true-false': 'Верно / неверно',
	'short-answer': 'Короткий ответ',
} as const satisfies Record<QuizQuestion['type'], string>

const QUESTION_TYPE_OPTIONS = [
	{
		value: 'single-choice',
		label: QUESTION_TYPE_LABELS['single-choice'],
	},
	{
		value: 'multi-choice',
		label: QUESTION_TYPE_LABELS['multi-choice'],
	},
	{
		value: 'true-false',
		label: QUESTION_TYPE_LABELS['true-false'],
	},
	{
		value: 'short-answer',
		label: QUESTION_TYPE_LABELS['short-answer'],
	},
] as const satisfies readonly {
	value: QuizQuestion['type']
	label: string
}[]

export const QuizQuestionEditor = ({
	question,
	number,
	onChange,
	onTypeChange,
	onRemove,
	answerHandlers,
	disabled = false,
}: QuizQuestionEditorProps) => (
	<article
		aria-label={`Вопрос ${number}`}
		className='min-w-0 space-y-4 rounded-lg border border-color_border_light bg-color_bg_white p-4'
	>
		<div className='flex items-center gap-3'>
			<span className='flex h-9 min-w-9 shrink-0 items-center justify-center rounded-md bg-[#EDF2FA] px-2 text-sm font-semibold text-color_brand_primary'>
				{String(number).padStart(2, '0')}
			</span>

			<div className='min-w-0 flex-1 space-y-0.5'>
				<h4 className='text-sm font-semibold text-color_text_primary'>
					Вопрос {number}
				</h4>

				<p className='caption text-color_text_secondary'>
					{QUESTION_TYPE_LABELS[question.type]}
				</p>
			</div>

			<button
				type='button'
				aria-label={`Удалить вопрос ${number}`}
				title='Удалить вопрос'
				disabled={disabled}
				onClick={onRemove}
				className='flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-color_text_secondary transition-colors hover:bg-color_system_red/10 hover:text-color_system_red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-not-allowed disabled:opacity-50'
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

		<div className='min-w-0 space-y-4 border-t border-color_border_light pt-4'>
			<Textarea
				label='Текст вопроса'
				value={question.prompt}
				placeholder='Введите текст вопроса'
				rows={2}
				className='resize-y'
				disabled={disabled}
				onChange={(event) => onChange({ prompt: event.target.value })}
			/>

			<div className='grid min-w-0 grid-cols-2 gap-4 w650:grid-cols-1'>
				<Select
					label='Тип вопроса'
					options={QUESTION_TYPE_OPTIONS}
					value={question.type}
					disabled={disabled}
					onChange={(event) => {
						const option = QUESTION_TYPE_OPTIONS.find(
							(item) => item.value === event.target.value
						)

						if (option) {
							onTypeChange(option.value)
						}
					}}
				/>

				<Input
					label='Баллы за вопрос'
					type='number'
					min='0'
					value={question.points}
					disabled={disabled}
					onChange={(event) =>
						onChange({
							points: Number(event.target.value),
						})
					}
				/>
			</div>
		</div>

		<QuizAnswerOptions
			{...answerHandlers}
			question={question}
			disabled={disabled}
		/>
	</article>
)
