import {
	createCourseApi,
	deleteCourseApi,
	updateCourseApi,
} from '../api/course.api'
import { syncCourseSyllabusApi } from '../api/syllabus.api'
import { mapCourseToSyllabusTree } from '../mappers/syllabus.mapper'
import type { Course } from '../types/course-types'
import { CourseMutationInput } from '../types/course.dto'
import { slugify } from '../utils/slugify'
import { notifyCoursesUpdated } from './course-events'

export type CreateCourseInput = {
	title: string
	slug?: string
	description?: string
	thumbnailUrl?: string
	instructorIds?: string[]
	tags?: string[]
	level?: Course['level']
	language?: string
	price?: number
	currency?: string
	status?: Course['status']
}

export const createCourseAsync = async (
	input: string | CreateCourseInput
): Promise<Course> => {
	const data: CreateCourseInput =
		typeof input === 'string' ? { title: input } : input
	const title = data.title.trim()
	const slug = data.slug?.trim() ? slugify(data.slug) : slugify(title)

	const payload: CourseMutationInput = {
		title,
		slug,
		description: data.description?.trim() ?? '',
		thumbnailUrl: data.thumbnailUrl?.trim() || undefined,
		instructorIds: data.instructorIds ?? [],
		tags: data.tags ?? [],
		level: data.level ?? 'beginner',
		language: data.language ?? 'ru',
		price:
			typeof data.price === 'number'
				? data.price
				: Number(data.price ?? 0) || 0,
		currency: data.currency ?? 'KGS',
		status: data.status ?? 'draft',
	}

	const created = await createCourseApi(payload)
	notifyCoursesUpdated()
	return created
}

export const deleteCourse = async (id: string): Promise<void> => {
	await deleteCourseApi(id)
	notifyCoursesUpdated()
}

export const updateCourse = async (course: Course): Promise<void> => {
	await updateCourseApi(course.id, {
		title: course.title,
		slug: course.slug,
		description: course.description,
		thumbnailUrl: course.thumbnailUrl,
		level: course.level,
		language: course.language,
		price: course.price,
		currency: course.currency ?? 'KGS',
		status: course.status,
		tags: course.tags,
	})

	if (Array.isArray(course.modules) && course.modules.length > 0) {
		await syncCourseSyllabusApi(course.id, mapCourseToSyllabusTree(course))
	}

	notifyCoursesUpdated()
}
