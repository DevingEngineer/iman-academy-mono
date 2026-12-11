import { Button } from '@/src/components/ui/Button'
import type { QuizQuestion, QuizStep } from '../../../types/course-types'
import type {
	QuizQuestionHandlers,
	QuizSettingsChanges,
} from '../../../types/lesson-editor.types'
import { LessonStepIcon } from '../shared/lesson-step.config'
import { QuizQuestionEditor } from './QuizQuestionEditor'
import { QuizSettings } from './QuizSettings'

type QuizStepEditorProps = {
	step: QuizStep
	onSettingsChange: (changes: QuizSettingsChanges) => void
	onAddQuestion: () => void
	getQuestionHandlers: (question: QuizQuestion) => QuizQuestionHandlers
	disabled?: boolean
}

const pluralRules = new Intl.PluralRules('ru-RU')

const formatQuestionsCount = (count: number): string => {
	const category = pluralRules.select(count)

	const label =
		category === 'one'
			? 'вопрос'
			: category === 'few'
			? 'вопроса'
			: 'вопросов'

	return `${count} ${label}`
}

const formatPointsCount = (count: number): string => {
	const category = pluralRules.select(count)

	const label =
		category === 'one' ? 'балл' : category === 'few' ? 'балла' : 'баллов'

	return `${count} ${label}`
}

export const QuizStepEditor = ({
	step,
	onSettingsChange,
	onAddQuestion,
	getQuestionHandlers,
	disabled = false,
}: QuizStepEditorProps) => {
	const questionsCount = step.questions.length

	const totalPoints = step.questions.reduce(
		(total, question) => total + question.points,
		0
	)

	return (
		<div className='min-w-0 space-y-4'>
			<QuizSettings
				settings={step}
				onChange={onSettingsChange}
				disabled={disabled}
			/>

			<section
				aria-label='Вопросы тестирования'
				className='min-w-0 space-y-4 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'
			>
				<div className='flex flex-wrap items-center justify-between gap-3 border-b border-color_border_light pb-4'>
					<div className='min-w-0 flex-1 space-y-1'>
						<h3 className='text-base font-semibold text-color_text_primary'>
							Вопросы
						</h3>

						<p className='supporting text-color_text_secondary'>
							{formatQuestionsCount(questionsCount)}
							{' · '}
							{formatPointsCount(totalPoints)}
						</p>
					</div>

					{questionsCount > 0 && (
						<Button
							type='button'
							size='sm'
							variant='outlined'
							disabled={disabled}
							onClick={onAddQuestion}
						>
							Добавить вопрос
						</Button>
					)}
				</div>

				{questionsCount === 0 ? (
					<div className='flex flex-col items-center gap-2 px-4 py-6 text-center'>
						<span className='flex h-12 w-12 items-center justify-center rounded-lg bg-[#EDF2FA] text-color_brand_primary'>
							<LessonStepIcon type='Quiz' />
						</span>

						<p className='text-sm font-semibold text-color_text_primary'>
							Пока нет вопросов
						</p>

						<p className='supporting text-color_text_secondary'>
							Добавьте первый вопрос для проверки знаний.
						</p>
					</div>
				) : (
					<ol className='space-y-4'>
						{step.questions.map((question, index) => (
							<li key={question.id}>
								<QuizQuestionEditor
									{...getQuestionHandlers(question)}
									question={question}
									number={index + 1}
									disabled={disabled}
								/>
							</li>
						))}
					</ol>
				)}

				<Button
					type='button'
					variant='outlined'
					disabled={disabled}
					onClick={onAddQuestion}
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
					Добавить вопрос
				</Button>
			</section>
		</div>
	)
}
