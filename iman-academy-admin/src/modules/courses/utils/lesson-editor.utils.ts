import type { ContentStatus, Step } from '../types/course-types'

const normalizeContentStatus = (value: unknown): ContentStatus => {
	const status = typeof value === 'string' ? value.toLowerCase() : undefined

	switch (status) {
		case 'draft':
		case 'published':
		case 'archived':
			return status

		default:
			return 'draft'
	}
}

export const normalizeSteps = (steps: readonly Step[]): Step[] =>
	steps.map((step, index) => ({
		...step,
		order: index + 1,
		status: normalizeContentStatus(step.status),
	}))

export const getInitialStepIndex = (stepNumber: string): number => {
	const number = Number(stepNumber)

	return Number.isInteger(number) && number > 0 ? number - 1 : 0
}
