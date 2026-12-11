import { z } from 'zod'
import { COURSE_CATEGORY_OPTIONS } from '../consts/course-categories'
import { COURSE_LANGUAGE_OPTIONS } from '../consts/course-languages'
import { COURSE_LEVEL_OPTIONS } from '../consts/course-levels'

const categoryValues = COURSE_CATEGORY_OPTIONS.map((option) => option.value)

const languageValues = COURSE_LANGUAGE_OPTIONS.map((option) => option.value)

const levelValues = COURSE_LEVEL_OPTIONS.map((option) => option.value)

const courseParametersSchema = z.object({
	instructorId: z.string(),

	category: z
		.union([z.enum(categoryValues), z.literal('')])
		.refine((value) => value !== '', {
			message: 'Выберите категорию курса.',
		}),

	language: z.enum(languageValues, {
		error: 'Выберите язык курса.',
	}),

	level: z.enum(levelValues, {
		error: 'Выберите уровень сложности.',
	}),

	certificate: z.enum(['none', 'certificate']),

	format: z.enum(['recorded', 'live', 'mixed']),
})

const coursePricingSchema = z
	.object({
		type: z.enum(['free', 'paid']),
		price: z.string(),
	})
	.superRefine(({ type, price }, ctx) => {
		if (type === 'free') return

		const normalizedPrice = price.trim()
		const numericPrice = Number(normalizedPrice)

		if (
			!/^\d+(\.\d{1,2})?$/.test(normalizedPrice) ||
			!Number.isFinite(numericPrice) ||
			numericPrice <= 0
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['price'],
				message:
					'Введите стоимость больше нуля, не более двух знаков после запятой.',
			})
		}
	})

export const courseCreateSchema = z.object({
	title: z.string().trim().min(1, 'Введите название курса.'),

	shortDescription: z.string().trim(),

	description: z.string().trim(),

	cover: z.file().nullable(),

	trailerUrl: z
		.string()
		.trim()
		.refine(
			(value) =>
				value === '' ||
				z
					.url({
						protocol: /^https?$/,
					})
					.safeParse(value).success,
			{
				message: 'Введите корректную ссылку на видео.',
			}
		),

	parameters: courseParametersSchema,

	pricing: coursePricingSchema,
})

export type CourseCreateFormValues = z.input<typeof courseCreateSchema>

export type CourseCreateValidatedValues = z.output<typeof courseCreateSchema>

export type CourseParametersFormValues = CourseCreateFormValues['parameters']

export type CoursePricingFormValues = CourseCreateFormValues['pricing']
