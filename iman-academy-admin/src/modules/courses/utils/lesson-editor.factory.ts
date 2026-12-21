import type {
	QuizOption,
	QuizQuestion,
	Step,
	StepType,
} from '../types/course-types'

const createId = (): string => {
	if (
		typeof crypto !== 'undefined' &&
		typeof crypto.randomUUID === 'function'
	) {
		return crypto.randomUUID()
	}

	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
		const r = (Math.random() * 16) | 0
		const v = c === 'x' ? r : (r & 0x3) | 0x8

		return v.toString(16)
	})
}

export const createOption = (text = ''): QuizOption => ({
	id: createId(),
	text,
})

export const createQuestion = (): QuizQuestion => ({
	id: createId(),
	prompt: '',
	type: 'single-choice',
	options: [createOption(), createOption()],
	correctOptionIds: [],
	points: 1,
})

export const createStep = (
	stepType: StepType,
	subModuleId: string,
	order: number
): Step => {
	const base = {
		id: createId(),
		subModuleId,
		title: 'Новый урок',
		description: '',
		order,
		estimatedDurationMinutes: undefined,
		isFreePreview: false,
		status: 'draft',
	} satisfies Omit<Step, 'stepType'>

	if (stepType === 'Content') {
		return {
			...base,
			stepType,
			body: '',
		}
	}

	if (stepType === 'Video') {
		return {
			...base,
			stepType,
			videoUrl: '',
			durationSeconds: 0,
		}
	}

	return {
		...base,
		stepType,
		questions: [createQuestion()],
		passingScorePercent: 70,
		allowRetake: true,
		timeLimitSeconds: undefined,
	}
}
