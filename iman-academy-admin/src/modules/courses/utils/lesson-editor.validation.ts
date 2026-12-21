import type { SubModule } from '../types/course-types'
import { isFiniteNumber } from './is-finite-number'

const isNonNegativeNumber = (value: unknown): boolean =>
	isFiniteNumber(value) && value >= 0

const isOptionalNonNegativeNumber = (value: unknown): boolean =>
	value == null || isNonNegativeNumber(value)

export const validateLessonDraft = (draft: SubModule): string | null => {
	if (!isOptionalNonNegativeNumber(draft.estimatedDurationMinutes)) {
		return 'Укажите корректную длительность урока в минутах.'
	}

	for (const [index, step] of draft.steps.entries()) {
		const stepLabel = `Элемент ${index + 1}`

		if (!isOptionalNonNegativeNumber(step.estimatedDurationMinutes)) {
			return `${stepLabel}: укажите корректную длительность в минутах.`
		}

		if (step.stepType === 'Video') {
			if (
				!isFiniteNumber(step.durationSeconds) ||
				step.durationSeconds <= 0
			) {
				return `${stepLabel}: для видеоурока укажите длительность в секундах.`
			}
		}

		if (step.stepType === 'Quiz') {
			if (
				!isFiniteNumber(step.passingScorePercent) ||
				step.passingScorePercent < 0 ||
				step.passingScorePercent > 100
			) {
				return `${stepLabel}: проходной балл должен быть от 0 до 100%.`
			}

			if (
				step.timeLimitSeconds != null &&
				(!isFiniteNumber(step.timeLimitSeconds) ||
					step.timeLimitSeconds < 1)
			) {
				return `${stepLabel}: укажите корректный лимит времени в секундах.`
			}

			for (const [questionIndex, question] of step.questions.entries()) {
				if (!isNonNegativeNumber(question.points)) {
					return `${stepLabel}, вопрос ${
						questionIndex + 1
					}: укажите корректное количество баллов.`
				}
			}
		}
	}

	return null
}
