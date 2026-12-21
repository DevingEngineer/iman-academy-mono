import type { QuizQuestion, QuizStep } from './course-types'

export type QuizSettingsFields = Pick<
	QuizStep,
	'passingScorePercent' | 'timeLimitSeconds' | 'allowRetake'
>

export type QuizSettingsChanges = Partial<QuizSettingsFields>

export type QuestionFields = Pick<QuizQuestion, 'prompt' | 'points'>

export type QuestionAnswerHandlers = {
	onOptionChange: (optionId: string, value: string) => void
	onCorrectChange: (optionId: string, checked: boolean) => void
	onAddOption: () => void
	onRemoveOption: (optionId: string) => void
	onCorrectAnswerChange: (value: string) => void
}

export type QuizQuestionHandlers = {
	onChange: (changes: Partial<QuestionFields>) => void
	onTypeChange: (type: QuizQuestion['type']) => void
	onRemove: () => void
	answerHandlers: QuestionAnswerHandlers
}
