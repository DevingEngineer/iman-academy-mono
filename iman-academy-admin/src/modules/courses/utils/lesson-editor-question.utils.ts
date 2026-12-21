import type { QuizQuestion } from '../types/course-types'
import { createOption } from './lesson-editor.factory'

type QuestionType = QuizQuestion['type']

type QuestionTypeChanges = Pick<
	QuizQuestion,
	'type' | 'options' | 'correctOptionIds' | 'correctAnswer'
>

const resolveQuestionOptions = (
	question: QuizQuestion,
	type: QuestionType
): QuizQuestion['options'] => {
	switch (type) {
		case 'short-answer':
			return undefined

		case 'true-false':
			return [createOption('Верно'), createOption('Неверно')]

		case 'single-choice':
		case 'multi-choice':
			return question.options?.length
				? question.options
				: [createOption(), createOption()]
	}
}

export const getQuestionTypeChanges = (
	question: QuizQuestion,
	type: QuestionType
): QuestionTypeChanges => ({
	type,
	options: resolveQuestionOptions(question, type),
	correctOptionIds: type === 'short-answer' ? undefined : [],
	correctAnswer: type === 'short-answer' ? '' : undefined,
})

export const updateCorrectOption = (
	question: QuizQuestion,
	optionId: string,
	checked: boolean
): QuizQuestion => {
	if (question.type !== 'multi-choice') {
		return {
			...question,
			correctOptionIds: checked ? [optionId] : [],
		}
	}

	const correctOptionIds = question.correctOptionIds ?? []

	return {
		...question,
		correctOptionIds: checked
			? [...new Set([...correctOptionIds, optionId])]
			: correctOptionIds.filter((id) => id !== optionId),
	}
}

export const updateOptionText = (
	question: QuizQuestion,
	optionId: string,
	text: string
): QuizQuestion => ({
	...question,
	options: question.options?.map((option) =>
		option.id === optionId ? { ...option, text } : option
	),
})

export const removeQuestionOption = (
	question: QuizQuestion,
	optionId: string
): QuizQuestion => ({
	...question,
	options: question.options?.filter((option) => option.id !== optionId),
	correctOptionIds: question.correctOptionIds?.filter((id) => id !== optionId),
})
