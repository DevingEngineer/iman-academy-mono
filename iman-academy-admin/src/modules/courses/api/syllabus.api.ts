import { ensureCsrfCookie, http } from '@/src/http'
import type { SyllabusTreeDto } from '@/src/types'

export async function fetchCourseSyllabusApi(
	courseId: string,
	signal?: AbortSignal
): Promise<SyllabusTreeDto> {
	const { data } = await http.get<SyllabusTreeDto>(
		`/api/courses/syllabus/${courseId}`,
		{ signal }
	)

	return data
}

export async function syncCourseSyllabusApi(
	courseId: string,
	payload: SyllabusTreeDto
): Promise<SyllabusTreeDto> {
	await ensureCsrfCookie()

	const { data } = await http.put<SyllabusTreeDto>(
		`/api/courses/syllabus/${courseId}/sync`,
		payload
	)

	return data
}
