import { isRecord } from '@/src/lib/is-record'
import type {
	ContentStatus,
	Module,
	QuizOption,
	QuizQuestion,
	Step,
	StepAttachment,
	SubModule,
} from '../types/course-types'
import { isFiniteNumber } from './is-finite-number'

function isOptionalString(value: unknown): boolean {
	return value === undefined || typeof value === 'string'
}

function isOptionalNumber(value: unknown): boolean {
	return value === undefined || isFiniteNumber(value)
}

function isOptionalBoolean(value: unknown): boolean {
	return value === undefined || typeof value === 'boolean'
}

function isContentStatus(value: unknown): value is ContentStatus {
	return value === 'draft' || value === 'published' || value === 'archived'
}

function isArrayOf<T>(
	value: unknown,
	guard: (item: unknown) => item is T
): value is T[] {
	return Array.isArray(value) && value.every(guard)
}

function isString(value: unknown): value is string {
	return typeof value === 'string'
}

function isStepAttachment(value: unknown): value is StepAttachment {
	return (
		isRecord(value) &&
		typeof value.id === 'string' &&
		typeof value.name === 'string' &&
		typeof value.url === 'string' &&
		typeof value.mimeType === 'string'
	)
}

function isQuizOption(value: unknown): value is QuizOption {
	return (
		isRecord(value) &&
		typeof value.id === 'string' &&
		typeof value.text === 'string'
	)
}

function isQuizQuestion(value: unknown): value is QuizQuestion {
	if (!isRecord(value)) return false

	const validType =
		value.type === 'single-choice' ||
		value.type === 'multi-choice' ||
		value.type === 'true-false' ||
		value.type === 'short-answer'

	return (
		typeof value.id === 'string' &&
		typeof value.prompt === 'string' &&
		validType &&
		isFiniteNumber(value.points) &&
		(value.options === undefined || isArrayOf(value.options, isQuizOption)) &&
		(value.correctOptionIds === undefined ||
			isArrayOf(value.correctOptionIds, isString)) &&
		isOptionalString(value.correctAnswer)
	)
}

function isStep(value: unknown): value is Step {
	if (!isRecord(value)) return false

	const validBase =
		typeof value.id === 'string' &&
		typeof value.subModuleId === 'string' &&
		typeof value.title === 'string' &&
		isFiniteNumber(value.order) &&
		isContentStatus(value.status) &&
		isOptionalString(value.description) &&
		isOptionalNumber(value.estimatedDurationMinutes) &&
		isOptionalBoolean(value.isFreePreview)

	if (!validBase) return false

	switch (value.stepType) {
		case 'Content':
			return (
				typeof value.body === 'string' &&
				(value.attachments === undefined ||
					isArrayOf(value.attachments, isStepAttachment))
			)

		case 'Video':
			return (
				typeof value.videoUrl === 'string' &&
				isFiniteNumber(value.durationSeconds) &&
				isOptionalString(value.captionsUrl) &&
				isOptionalString(value.transcript)
			)

		case 'Quiz':
			return (
				isArrayOf(value.questions, isQuizQuestion) &&
				isFiniteNumber(value.passingScorePercent) &&
				typeof value.allowRetake === 'boolean' &&
				isOptionalNumber(value.timeLimitSeconds)
			)

		default:
			return false
	}
}

function isSubModule(value: unknown): value is SubModule {
	return (
		isRecord(value) &&
		typeof value.id === 'string' &&
		typeof value.moduleId === 'string' &&
		typeof value.title === 'string' &&
		isFiniteNumber(value.order) &&
		isOptionalString(value.courseId) &&
		isOptionalString(value.courseSlug) &&
		isOptionalString(value.courseTitle) &&
		isOptionalString(value.description) &&
		isOptionalNumber(value.estimatedDurationMinutes) &&
		isArrayOf(value.steps, isStep)
	)
}

export function isCourseModule(value: unknown): value is Module {
	return (
		isRecord(value) &&
		typeof value.id === 'string' &&
		typeof value.courseId === 'string' &&
		typeof value.title === 'string' &&
		isFiniteNumber(value.order) &&
		isContentStatus(value.status) &&
		isOptionalString(value.description) &&
		isOptionalNumber(value.estimatedDurationMinutes) &&
		isArrayOf(value.subModules, isSubModule)
	)
}
