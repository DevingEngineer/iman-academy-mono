import { normalizeEnrollmentStatus } from '@/src/lib/course-utils'
import type {
	StudentCourseLearningDto,
	StudentLearningDto,
	StudentLearningResumeDto,
} from '@/src/types/student-learning'
import { MOCK_SYLLABUS_TREES } from '../data/curriculum'
import { MOCK_COURSE_PROGRESS, type MockCourseProgress } from '../data/progress'
import { MOCK_SUBMODULES } from '../data/submodules'
import {
	mockFetchMyCourseEnrollment,
	mockFetchMyCourses,
} from './courses.mock-api'

const MOCK_AQIDA_LAST_ACTIVITY_AT = '2026-11-28T14:30:00Z'

function createResume(
	progress: MockCourseProgress
): StudentLearningResumeDto | null {
	const { resumeSubModuleId, resumeStepId } = progress

	if (!resumeSubModuleId && !resumeStepId) {
		return null
	}

	if (!resumeSubModuleId || !resumeStepId) {
		throw new Error(`Incomplete mock resume data: ${progress.courseId}`)
	}

	const syllabus = MOCK_SYLLABUS_TREES.find(
		(item) => item.courseId === progress.courseId
	)

	const courseModule = syllabus?.modules.find((item) =>
		item.subModules.some((lesson) => lesson.subModuleId === resumeSubModuleId)
	)

	const lesson = MOCK_SUBMODULES.find((item) => item.id === resumeSubModuleId)

	const step = lesson?.steps.find((item) => item.id === resumeStepId)

	if (
		!courseModule?.moduleId ||
		!lesson?.id ||
		!step?.id ||
		lesson.moduleId !== courseModule.moduleId
	) {
		throw new Error(`Invalid mock resume data: ${progress.courseId}`)
	}

	return {
		moduleId: courseModule.moduleId,
		moduleName: courseModule.moduleName,
		subModuleId: lesson.id,
		subModuleName: lesson.title,
		stepId: step.id,
		stepTitle: step.title,
	}
}

export async function mockFetchStudentLearning(): Promise<StudentLearningDto> {
	const availableCourses = await mockFetchMyCourses()

	const courses = await Promise.all(
		availableCourses.map(async (course) => {
			const enrollment = await mockFetchMyCourseEnrollment(course.id)

			const progress = MOCK_COURSE_PROGRESS.find(
				(item) => item.courseId === course.id
			)

			if (!progress) {
				throw new Error(`Mock course progress not found: ${course.id}`)
			}

			const status = normalizeEnrollmentStatus(enrollment.status)

			const lastActivityAt =
				status === 'completed'
					? enrollment.completedAt
					: course.slug === 'osnovy-aqida'
					? MOCK_AQIDA_LAST_ACTIVITY_AT
					: null

			return {
				...enrollment,
				completedLessons: progress.completedLessons,
				totalLessons: progress.totalLessons,
				progressPercent: progress.progressPercent,
				lastActivityAt,
				resume: createResume(progress),
			} satisfies StudentCourseLearningDto
		})
	)

	const inProgressCourses = courses.filter(
		(course) =>
			normalizeEnrollmentStatus(course.status) === 'active' &&
			course.lastActivityAt !== null
	).length

	const completedCourses = courses.filter(
		(course) => normalizeEnrollmentStatus(course.status) === 'completed'
	).length

	return {
		summary: {
			coursesCount: courses.length,
			inProgressCourses,
			completedCourses,
		},
		courses,
	}
}
