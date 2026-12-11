import type { CourseLevel } from '../types/course-types'

export const COURSE_LEVEL_LABELS = {
	beginner: 'Начальный',
	intermediate: 'Средний',
	advanced: 'Продвинутый',
} as const satisfies Record<CourseLevel, string>

export const COURSE_LEVEL_OPTIONS = (
	Object.keys(COURSE_LEVEL_LABELS) as CourseLevel[]
).map((value) => ({
	value,
	label: COURSE_LEVEL_LABELS[value],
}))
