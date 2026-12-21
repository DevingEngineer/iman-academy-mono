import { normalizeEnrollmentStatus } from '@/src/lib/course-utils'
import type {
	StudentCourseLearningDto,
	StudentLearningResumeDto,
} from '@/src/types/student-learning'

type ResumableCourse = StudentCourseLearningDto & {
	resume: StudentLearningResumeDto
}

function isResumableCourse(
	course: StudentCourseLearningDto
): course is ResumableCourse {
	return (
		normalizeEnrollmentStatus(course.status) === 'active' &&
		course.completedAt === null &&
		course.resume !== null
	)
}

function getTimestamp(value: string | null | undefined): number {
	if (!value) return 0

	const timestamp = Date.parse(value)

	return Number.isFinite(timestamp) ? timestamp : 0
}

export function selectResumeCourse(
	courses: readonly StudentCourseLearningDto[]
): ResumableCourse | null {
	const resumableCourses = courses.filter(isResumableCourse)

	resumableCourses.sort((first, second) => {
		const activityDifference =
			getTimestamp(second.lastActivityAt) -
			getTimestamp(first.lastActivityAt)

		if (activityDifference !== 0) {
			return activityDifference
		}

		return getTimestamp(second.enrolledAt) - getTimestamp(first.enrolledAt)
	})

	return resumableCourses[0] ?? null
}
