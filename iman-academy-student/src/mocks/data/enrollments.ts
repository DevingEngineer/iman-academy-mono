import type { StudentEnrollmentDto } from '@/src/types/auth'
import { MOCK_COURSES } from './courses'

type MockEnrollmentDefinition = {
	enrollmentId: string
	courseSlug: string
	status: 'PendingRequest' | 'Active' | 'Completed'
	enrolledAt: string
	completedAt: string | null
	progressPercent: number | null
}

const ENROLLMENT_DEFINITIONS: MockEnrollmentDefinition[] = [
	{
		enrollmentId: '00000000-0000-4000-8001-000000000001',
		courseSlug: 'osnovy-aqida',
		status: 'Active',
		enrolledAt: '2026-11-10T09:00:00Z',
		completedAt: null,
		progressPercent: 44,
	},
	{
		enrollmentId: '00000000-0000-4000-8001-000000000002',
		courseSlug: 'arabic-for-beginners',
		status: 'Active',
		enrolledAt: '2026-11-15T09:00:00Z',
		completedAt: null,
		progressPercent: 0,
	},
	{
		enrollmentId: '00000000-0000-4000-8001-000000000003',
		courseSlug: 'fiqh-purification-and-prayer',
		status: 'Completed',
		enrolledAt: '2026-11-05T09:00:00Z',
		completedAt: '2026-11-20T09:00:00Z',
		progressPercent: 100,
	},
	{
		enrollmentId: '00000000-0000-4000-8001-000000000004',
		courseSlug: 'quran-and-tajweed',
		status: 'PendingRequest',
		enrolledAt: '2026-11-25T09:00:00Z',
		completedAt: null,
		progressPercent: null,
	},
]

export const MOCK_ENROLLMENTS: StudentEnrollmentDto[] =
	ENROLLMENT_DEFINITIONS.map(({ courseSlug, ...enrollment }) => {
		const course = MOCK_COURSES.find((item) => item.slug === courseSlug)

		if (!course) {
			throw new Error(`Mock enrollment course not found: ${courseSlug}`)
		}

		return {
			...enrollment,
			course,
		} satisfies StudentEnrollmentDto
	})
