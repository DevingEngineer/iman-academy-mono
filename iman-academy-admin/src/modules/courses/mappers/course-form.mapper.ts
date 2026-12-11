import { COURSE_LANGUAGE_OPTIONS } from '../consts/course-languages'
import type { CourseEditFormValues } from '../schemas/course-edit.schema'
import type { Course } from '../types/course-types'

type CourseEditParameters = CourseEditFormValues['parameters']

type CourseEditDetails = {
	shortDescription?: string
	trailerUrl?: string
	category?: CourseEditParameters['category']
	certificate?: CourseEditParameters['certificate']
	format?: CourseEditParameters['format']
	instructorId?: string
}

const resolveCourseLanguage = (
	language: Course['language']
): CourseEditParameters['language'] => {
	const option = COURSE_LANGUAGE_OPTIONS.find(
		(item) => item.value === language
	)

	return option?.value ?? 'ru'
}

export const mapCourseToEditFormValues = (
	course: Course,
	details: CourseEditDetails = {}
): CourseEditFormValues => {
	const isPaid = course.price > 0

	return {
		title: course.title,
		shortDescription: details.shortDescription ?? '',
		description: course.description,
		cover: course.thumbnailUrl || null,
		trailerUrl: details.trailerUrl ?? '',

		parameters: {
			instructorId:
				details.instructorId ??
				(course.instructorIds.length === 1
					? course.instructorIds[0] ?? ''
					: ''),
			category: details.category ?? '',
			language: resolveCourseLanguage(course.language),
			level: course.level,
			certificate: details.certificate ?? 'none',
			format: details.format ?? 'recorded',
		},

		pricing: {
			type: isPaid ? 'paid' : 'free',
			price: isPaid ? String(course.price) : '',
		},
	}
}
