import { z } from 'zod'

export const courseProgramItemSchema = z.object({
	title: z.string().trim().min(1, 'Введите название.'),

	description: z.string().trim(),
})

export type CourseProgramItemFormValues = z.input<
	typeof courseProgramItemSchema
>

export type CourseProgramItemValidatedValues = z.output<
	typeof courseProgramItemSchema
>
