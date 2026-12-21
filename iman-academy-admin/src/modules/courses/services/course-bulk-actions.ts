import {
	deleteCourseApi,
	fetchCourseById,
	updateCourseApi,
} from '../api/course.api'
import type { ContentStatus, Course, EntityId } from '../types/course-types'
import { notifyCoursesUpdated } from './course-events'

export type CourseBulkAction = 'publish' | 'archive' | 'delete'

export type CourseBulkFailure = {
	courseId: EntityId
	courseTitle: string
	error: unknown
}

export type CourseBulkResult = {
	succeeded: EntityId[]
	failed: CourseBulkFailure[]
}

const ACTION_STATUSES = {
	publish: 'published',
	archive: 'archived',
} as const satisfies Record<Exclude<CourseBulkAction, 'delete'>, ContentStatus>

const updateCourseStatus = async (
	courseId: EntityId,
	status: ContentStatus
): Promise<void> => {
	const course = await fetchCourseById(courseId)

	if (course.status === status) return

	const updatedCourse = await updateCourseApi(course.id, {
		title: course.title,
		slug: course.slug,
		description: course.description,
		thumbnailUrl: course.thumbnailUrl,
		instructorIds: course.instructorIds,
		tags: course.tags,
		level: course.level,
		language: course.language,
		price: course.price,
		currency: course.currency,
		status,
	})

	if (updatedCourse.status !== status) {
		throw new Error('Сервер не подтвердил изменение статуса курса.')
	}
}

const executeCourseAction = async (
	course: Course,
	action: CourseBulkAction
): Promise<void> => {
	if (action === 'delete') {
		await deleteCourseApi(course.id)
		return
	}

	await updateCourseStatus(course.id, ACTION_STATUSES[action])
}

export const executeCourseBulkAction = async (
	courses: readonly Course[],
	action: CourseBulkAction
): Promise<CourseBulkResult> => {
	const result: CourseBulkResult = {
		succeeded: [],
		failed: [],
	}

	for (const course of courses) {
		try {
			await executeCourseAction(course, action)

			result.succeeded.push(course.id)
		} catch (error) {
			result.failed.push({
				courseId: course.id,
				courseTitle: course.title,
				error,
			})
		}
	}

	if (courses.length > 0) {
		notifyCoursesUpdated()
	}

	return result
}
