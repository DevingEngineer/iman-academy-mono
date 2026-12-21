import { normalizeEnrollmentStatus } from '@/src/lib/course-utils'
import {
	AuthApiError,
	type CourseDto,
	type StepDto,
	type StudentEnrollmentDto,
	type SubModuleDto,
	type SyllabusTreeDto,
} from '@/src/types/auth'
import { MOCK_COURSES } from '../data/courses'
import { MOCK_SYLLABUS_TREES } from '../data/curriculum'
import { MOCK_ENROLLMENTS } from '../data/enrollments'
import { MOCK_STEPS, MOCK_SUBMODULES } from '../data/submodules'

const MOCK_RESPONSE_DELAY_MS = 300

const enrollments = structuredClone(MOCK_ENROLLMENTS)

function mockResponse<T>(data: T): Promise<T> {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(structuredClone(data))
		}, MOCK_RESPONSE_DELAY_MS)
	})
}

function findOrThrow<T>(
	items: readonly T[],
	predicate: (item: T) => boolean,
	message: string
): T {
	const item = items.find(predicate)

	if (item === undefined) {
		throw new AuthApiError(message, 404)
	}

	return item
}

export function mockFetchCourses(): Promise<CourseDto[]> {
	return mockResponse(MOCK_COURSES)
}

export async function mockFetchCourse(courseId: string): Promise<CourseDto> {
	const course = findOrThrow(
		MOCK_COURSES,
		(item) => item.id === courseId,
		'Курс не найден.'
	)

	return mockResponse(course)
}

export function mockFetchMyCourses(): Promise<CourseDto[]> {
	const courses = enrollments
		.filter((enrollment) => {
			const status = normalizeEnrollmentStatus(enrollment.status)

			return status === 'active' || status === 'completed'
		})
		.map((enrollment) => enrollment.course)

	return mockResponse(courses)
}

export async function mockFetchMyCourseEnrollment(
	courseId: string
): Promise<StudentEnrollmentDto> {
	const enrollment = findOrThrow(
		enrollments,
		(item) => item.course.id === courseId,
		'Зачисление не найдено.'
	)

	return mockResponse(enrollment)
}

export async function mockRequestEnrollment(courseId: string): Promise<void> {
	const course = findOrThrow(
		MOCK_COURSES,
		(item) => item.id === courseId,
		'Курс не найден.'
	)

	const existingEnrollment = enrollments.find(
		(item) => item.course.id === courseId
	)

	if (existingEnrollment) {
		throw new AuthApiError(
			'Заявка или зачисление на этот курс уже существует.',
			409
		)
	}

	const enrollment: StudentEnrollmentDto = {
		enrollmentId: crypto.randomUUID(),
		status: 'PendingRequest',
		enrolledAt: new Date().toISOString(),
		completedAt: null,
		progressPercent: null,
		course: structuredClone(course),
	}

	enrollments.push(enrollment)

	await mockResponse(undefined)
}

export async function mockFetchCourseSyllabus(
	courseId: string
): Promise<SyllabusTreeDto> {
	const syllabus = findOrThrow(
		MOCK_SYLLABUS_TREES,
		(item) => item.courseId === courseId,
		'Программа курса не найдена.'
	)

	return mockResponse(syllabus)
}

export async function mockFetchSubModule(
	subModuleId: string
): Promise<SubModuleDto> {
	const subModule = findOrThrow(
		MOCK_SUBMODULES,
		(item) => item.id === subModuleId,
		'Урок не найден.'
	)

	return mockResponse(subModule)
}

export async function mockFetchStep(stepId: string): Promise<StepDto> {
	const step = findOrThrow(
		MOCK_STEPS,
		(item) => item.id === stepId,
		'Учебный шаг не найден.'
	)

	return mockResponse(step)
}
