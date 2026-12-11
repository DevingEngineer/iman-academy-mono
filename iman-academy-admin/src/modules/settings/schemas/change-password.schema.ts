import { z } from 'zod'

export const changePasswordSchema = z
	.object({
		currentPassword: z.string().min(1, 'Введите текущий пароль'),

		newPassword: z.string().min(1, 'Введите новый пароль'),

		confirmPassword: z.string().min(1, 'Подтвердите новый пароль'),
	})
	.refine(
		({ currentPassword, newPassword }) => currentPassword !== newPassword,
		{
			path: ['newPassword'],
			message: 'Новый пароль должен отличаться от текущего',
		}
	)
	.refine(
		({ newPassword, confirmPassword }) => newPassword === confirmPassword,
		{
			path: ['confirmPassword'],
			message: 'Пароли не совпадают',
		}
	)

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>
