import { z } from 'zod'
import { courseCreateSchema } from './course-create.schema'

export const courseEditSchema = courseCreateSchema.extend({
	cover: z
		.union([
			z.file(),
			z.url({
				protocol: /^https?$/,
			}),
		])
		.nullable(),
})

export type CourseEditFormValues = z.input<typeof courseEditSchema>

export type CourseEditValidatedValues = z.output<typeof courseEditSchema>
