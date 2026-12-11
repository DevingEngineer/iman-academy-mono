import { ensureCsrfCookie, http } from '@/src/http'
import { isRecord } from '@/src/lib/is-record'

export async function enrollStudentsApi(
	courseId: string,
	studentIds: string[]
): Promise<void> {
	await ensureCsrfCookie()

	await http.post('/api/admin/enrollments/enroll', {
		courseId,
		studentIds,
	})
}

export async function approveEnrollmentApi(
	enrollmentId: string
): Promise<void> {
	await ensureCsrfCookie()

	await http.post(`/api/admin/enrollments/${enrollmentId}/approve`)
}

export type AdminEnrollment = {
	id: string
	studentId: string
	studentName: string
	studentEmail: string
	courseId: string
	courseTitle: string
	status: string | number
	enrolledAt: string | null
}

function firstString(...values: unknown[]): string {
	return (
		values.find(
			(value): value is string =>
				typeof value === 'string' && value.length > 0
		) ?? ''
	)
}

function normalizeAdminEnrollment(value: unknown): AdminEnrollment | null {
	if (!isRecord(value)) return null

	const course = isRecord(value.course) ? value.course : {}

	const student = isRecord(value.student) ? value.student : {}

	const id = firstString(value.enrollmentId, value.id)

	if (!id) return null

	return {
		id,
		studentId: firstString(value.studentId, student.id, student.userId),
		studentName: firstString(
			value.studentName,
			student.fullName,
			student.userName,
			student.name
		),
		studentEmail: firstString(value.studentEmail, student.email),
		courseId: firstString(value.courseId, course.id),
		courseTitle: firstString(value.courseTitle, course.title),
		status:
			typeof value.status === 'number' || typeof value.status === 'string'
				? value.status
				: 'Unknown',
		enrolledAt:
			typeof value.enrolledAt === 'string' ? value.enrolledAt : null,
	}
}

export async function fetchAdminEnrollmentsApi(
	signal?: AbortSignal
): Promise<AdminEnrollment[]> {
	const { data } = await http.get<unknown>('/api/admin/enrollments', {
		signal,
	})

	const items: unknown[] = Array.isArray(data)
		? data
		: isRecord(data) && Array.isArray(data.items)
		? data.items
		: []

	return items
		.map(normalizeAdminEnrollment)
		.filter((item): item is AdminEnrollment => item !== null)
}
