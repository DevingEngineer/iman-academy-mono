import { isRecord } from '@/src/lib/is-record'
import type { Course, Module } from '../types/course-types'
import type {
	CourseMutationDto,
	CourseMutationInput,
} from '../types/course.dto'
import { isCourseModule } from '../utils/course-model.guards'

function mapLevelToBackend(level?: Course['level'] | null): number {
	switch (level) {
		case 'intermediate':
			return 1
		case 'advanced':
			return 2
		case 'beginner':
		default:
			return 0
	}
}

function mapStatusToBackend(status?: Course['status'] | null): number {
	switch (status) {
		case 'published':
			return 1
		case 'archived':
			return 2
		case 'draft':
		default:
			return 0
	}
}

export function mapCourseMutationToBackend(
	payload: CourseMutationInput
): CourseMutationDto {
	return {
		title: payload.title,
		slug: payload.slug,
		description: payload.description,
		thumbnailUrl: payload.thumbnailUrl,
		instructorIds: payload.instructorIds,
		tags: payload.tags,
		language: payload.language,
		price: payload.price,
		currency: payload.currency,
		level: mapLevelToBackend(payload.level),
		status: mapStatusToBackend(payload.status),
	}
}

function mapBackendLevel(level: unknown): Course['level'] {
	if (typeof level === 'number') {
		switch (level) {
			case 1:
				return 'intermediate'
			case 2:
				return 'advanced'
			default:
				return 'beginner'
		}
	}

	if (typeof level === 'string') {
		const lower = level.toLowerCase()

		if (lower === 'intermediate') return 'intermediate'
		if (lower === 'advanced') return 'advanced'

		return 'beginner'
	}

	return 'beginner'
}

function mapBackendStatus(status: unknown): Course['status'] {
	if (typeof status === 'number') {
		switch (status) {
			case 1:
				return 'published'
			case 2:
				return 'archived'
			default:
				return 'draft'
		}
	}

	if (typeof status === 'string') {
		const lower = status.toLowerCase()

		if (lower === 'published') return 'published'
		if (lower === 'archived') return 'archived'

		return 'draft'
	}

	return 'draft'
}

function toFiniteNumber(value: unknown, fallback = 0): number {
	if (typeof value !== 'number' && typeof value !== 'string') {
		return fallback
	}

	if (typeof value === 'string' && value.trim().length === 0) {
		return fallback
	}

	const number = Number(value)

	return Number.isFinite(number) ? number : fallback
}

function toStringArray(value: unknown): string[] {
	if (!Array.isArray(value)) return []

	return value.filter((item): item is string => typeof item === 'string')
}

function isCourseId(value: unknown): value is string | number {
	return (
		(typeof value === 'string' && value.trim().length > 0) ||
		(typeof value === 'number' && Number.isFinite(value))
	)
}

function toString(value: unknown, fallback = ''): string {
	return typeof value === 'string' ? value : fallback
}

function normalizeCourseModules(value: unknown): Module[] {
	if (value == null) return []

	if (!Array.isArray(value) || !value.every(isCourseModule)) {
		throw new Error('Invalid course modules response')
	}

	return value
}

export function mapBackendCourse(value: unknown): Course {
	if (!isRecord(value) || !isCourseId(value.id)) {
		throw new Error('Invalid course response')
	}

	const id = String(value.id)
	const modules = normalizeCourseModules(value.modules)
	const now = new Date().toISOString()

	return {
		id,
		title: toString(value.title),
		slug: toString(value.slug, id),
		description: toString(value.description),
		thumbnailUrl:
			typeof value.thumbnailUrl === 'string'
				? value.thumbnailUrl
				: undefined,
		instructorIds: toStringArray(value.instructorIds),
		tags: toStringArray(value.tags),
		level: mapBackendLevel(value.level),
		language: toString(value.language, 'ru'),
		price: toFiniteNumber(value.price),
		currency: toString(value.currency, 'KGS'),
		status: mapBackendStatus(value.status),
		createdAt: toString(value.createdAt, now),
		updatedAt: toString(value.updatedAt, now),
		modulesCount: toFiniteNumber(value.modulesCount, modules.length),
		modules,
	}
}
