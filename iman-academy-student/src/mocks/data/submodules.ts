import type { StepDto, SubModuleDto } from '@/src/types/auth'
import { MOCK_CONTENT_STEPS } from './content-steps'
import { MOCK_SYLLABUS_TREES } from './curriculum'
import { MOCK_QUIZ_STEPS } from './quiz-steps'
import { MOCK_VIDEO_STEPS } from './video-steps'

export const MOCK_STEPS: StepDto[] = [
	...MOCK_CONTENT_STEPS,
	...MOCK_VIDEO_STEPS,
	...MOCK_QUIZ_STEPS,
]

const stepsBySubModuleId = new Map<string, StepDto[]>()

for (const step of MOCK_STEPS) {
	if (!step.subModuleId) {
		throw new Error(`Mock step has no lesson ID: ${step.id}`)
	}

	const steps = stepsBySubModuleId.get(step.subModuleId)

	if (steps) {
		steps.push(step)
	} else {
		stepsBySubModuleId.set(step.subModuleId, [step])
	}
}

export const MOCK_SUBMODULES: SubModuleDto[] = MOCK_SYLLABUS_TREES.flatMap(
	(syllabus) =>
		syllabus.modules.flatMap((module) =>
			module.subModules.map((lesson) => {
				const { subModuleId, moduleId } = lesson

				if (!subModuleId || !moduleId) {
					throw new Error(
						`Mock lesson has invalid IDs: ${lesson.subModuleName}`
					)
				}

				const steps = [...(stepsBySubModuleId.get(subModuleId) ?? [])].sort(
					(a, b) => Number(a.order) - Number(b.order)
				)

				const estimatedDurationMinutes = steps.reduce(
					(total, step) =>
						total + Number(step.estimatedDurationMinutes ?? 0),
					0
				)

				return {
					id: subModuleId,
					moduleId,
					title: lesson.subModuleName,
					description: null,
					order: lesson.order,
					estimatedDurationMinutes,
					steps,
				} satisfies SubModuleDto
			})
		)
)
