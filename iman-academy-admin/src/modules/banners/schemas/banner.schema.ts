import {
	IMAGE_MAX_SIZE_BYTES,
	IMAGE_MAX_SIZE_MB,
	IMAGE_TYPES,
} from '@/src/consts/image-upload'
import { z } from 'zod'
import { BANNER_STATUSES } from '../types/banner.types'

export const bannerSchema = z
	.object({
		title: z.string().trim().min(1, 'Введите название баннера.'),

		image: z
			.union([
				z
					.file()
					.min(1, 'Файл не должен быть пустым.')
					.max(
						IMAGE_MAX_SIZE_BYTES,
						`Размер изображения не должен превышать ${IMAGE_MAX_SIZE_MB} МБ.`
					)
					.mime([...IMAGE_TYPES], 'Допустимые форматы: JPEG, PNG, WebP.'),
				z.url({
					protocol: /^https?$/,
				}),
			])
			.nullable(),

		linkUrl: z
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
					message: 'Введите корректную ссылку.',
				}
			),

		status: z.enum(BANNER_STATUSES),
	})
	.superRefine(({ image, status }, ctx) => {
		if (status === 'active' && !image) {
			ctx.addIssue({
				code: 'custom',
				path: ['image'],
				message: 'Загрузите изображение баннера.',
			})
		}
	})

export type BannerFormValues = z.input<typeof bannerSchema>

export type BannerValidatedValues = z.output<typeof bannerSchema>
