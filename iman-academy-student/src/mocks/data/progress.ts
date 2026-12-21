import { MOCK_SYLLABUS_TREES } from './curriculum'
import { MOCK_ENROLLMENTS } from './enrollments'
import { MOCK_SUBMODULES } from './submodules'

export type MockCourseProgress = {
	courseId: string
	courseTitle: string
	completedStepIds: string[]
	completedLessons: number
	totalLessons: number
	progressPercent: number
	resumeSubModuleId: string | null
	resumeStepId: string | null
}

export const MOCK_COURSE_PROGRESS: MockCourseProgress[] =
	MOCK_ENROLLMENTS.filter(
		(enrollment) =>
			enrollment.status === 'Active' || enrollment.status === 'Completed'
	).map((enrollment) => {
		const { course } = enrollment

		const syllabus = MOCK_SYLLABUS_TREES.find(
			(item) => item.courseId === course.id
		)

		if (!syllabus) {
			throw new Error(`Mock syllabus not found: ${course.id}`)
		}

		const lessons = syllabus.modules
			.flatMap((module) => module.subModules)
			.map((lesson) => {
				const subModule = MOCK_SUBMODULES.find(
					(item) => item.id === lesson.subModuleId
				)

				if (!subModule) {
					throw new Error(`Mock lesson not found: ${lesson.subModuleId}`)
				}

				return subModule
			})

		const totalLessons = lessons.length

		const completedLessonsCount =
			enrollment.status === 'Completed'
				? totalLessons
				: course.slug === 'osnovy-aqida'
				? 4
				: 0

		const completedLessons = lessons.slice(0, completedLessonsCount)

		const completedStepIds = completedLessons.flatMap((lesson) =>
			lesson.steps.map((step) => {
				if (!step.id) {
					throw new Error(`Mock step ID is missing: ${step.title}`)
				}

				return step.id
			})
		)

		const progressPercent =
			totalLessons > 0
				? Math.round((completedLessons.length / totalLessons) * 100)
				: 0

		const resumeLesson = lessons[completedLessons.length] ?? null

		const resumeStep = resumeLesson?.steps[0] ?? null

		if (progressPercent !== Number(enrollment.progressPercent)) {
			throw new Error(`Mock enrollment progress mismatch: ${course.id}`)
		}

		return {
			courseId: course.id,
			courseTitle: course.title,
			completedStepIds,
			completedLessons: completedLessons.length,
			totalLessons,
			progressPercent,
			resumeSubModuleId: resumeLesson?.id ?? null,
			resumeStepId: resumeStep?.id ?? null,
		} satisfies MockCourseProgress
	})
