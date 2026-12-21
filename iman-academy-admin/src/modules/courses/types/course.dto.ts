import type { Course, Module } from './course-types'

export interface CourseResponseDto {
	id: string | number
	title?: string | null
	slug?: string | null
	description?: string | null
	thumbnailUrl?: string | null
	instructorIds?: string[] | null
	tags?: string[] | null
	level?: number | string | null
	language?: string | null
	price?: number | string | null
	currency?: string | null
	status?: number | string | null
	createdAt?: string | null
	updatedAt?: string | null
	modulesCount?: number | string | null
	modules?: Module[] | null
}

export type CourseMutationInput = Partial<
	Pick<
		Course,
		| 'title'
		| 'slug'
		| 'description'
		| 'thumbnailUrl'
		| 'instructorIds'
		| 'tags'
		| 'level'
		| 'language'
		| 'price'
		| 'currency'
		| 'status'
	>
>

export type CourseMutationDto = Omit<
	CourseMutationInput,
	'level' | 'status'
> & {
	level: number
	status: number
}
