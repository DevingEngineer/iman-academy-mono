import { ensureCsrfCookie, http } from '@/src/http'
import {
	mapBackendCourse,
	mapCourseMutationToBackend,
} from '../mappers/course.mapper'
import type { Course } from '../types/course-types'
import type { CourseMutationInput } from '../types/course.dto'

export async function fetchCourses(signal?: AbortSignal): Promise<Course[]> {
	const { data } = await http.get<unknown>('/api/courses', { signal })

	if (data == null) return []

	if (!Array.isArray(data)) {
		throw new Error('Invalid courses response')
	}

	return data.map(mapBackendCourse)
}

export async function fetchCourseById(
	id: string,
	signal?: AbortSignal
): Promise<Course> {
	const { data } = await http.get<unknown>(`/api/courses/${id}`, { signal })

	return mapBackendCourse(data)
}

export async function createCourseApi(
	payload: CourseMutationInput
): Promise<Course> {
	await ensureCsrfCookie()

	const { data } = await http.post<unknown>(
		'/api/courses',
		mapCourseMutationToBackend(payload)
	)

	return mapBackendCourse(data)
}

export async function updateCourseApi(
	id: string,
	payload: CourseMutationInput
): Promise<Course> {
	await ensureCsrfCookie()

	const { data } = await http.put<unknown>(
		`/api/courses/${id}`,
		mapCourseMutationToBackend(payload)
	)

	return mapBackendCourse(data)
}

export async function deleteCourseApi(id: string): Promise<void> {
	await ensureCsrfCookie()

	await http.delete(`/api/courses/${id}`)
}
