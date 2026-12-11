'use client'

import { changePassword } from '@/src/auth'
import { Button } from '@/src/components/ui/Button'
import { FormSection } from '@/src/components/ui/FormSection'
import { Input } from '@/src/components/ui/Input'
import { logError } from '@/src/lib/log-error'
import { zodResolver } from '@hookform/resolvers/zod'
import { isAxiosError } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import {
	changePasswordSchema,
	type ChangePasswordFormValues,
} from '../schemas/change-password.schema'

const DEFAULT_VALUES: ChangePasswordFormValues = {
	currentPassword: '',
	newPassword: '',
	confirmPassword: '',
}

export const ChangePasswordForm = () => {
	const [success, setSuccess] = useState(false)

	const {
		register,
		handleSubmit,
		reset,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<ChangePasswordFormValues>({
		resolver: zodResolver(changePasswordSchema),
		defaultValues: DEFAULT_VALUES,
	})

	const onSubmit = async ({
		currentPassword,
		newPassword,
	}: ChangePasswordFormValues) => {
		setSuccess(false)

		try {
			await changePassword({
				currentPassword,
				newPassword,
			})

			reset()
			setSuccess(true)
		} catch (error: unknown) {
			logError('Failed to change password', error)

			setError('root.server', {
				message:
					isAxiosError(error) && error.response?.status === 429
						? 'Слишком много попыток. Попробуйте позже.'
						: 'Не удалось изменить пароль. Проверьте введённые данные и попробуйте снова.',
			})
		}
	}

	return (
		<FormSection title='Изменение пароля'>
			<form
				onSubmit={handleSubmit(onSubmit)}
				onChange={() => {
					if (success) {
						setSuccess(false)
					}
				}}
				className='max-w-md space-y-5'
				noValidate
			>
				<Input
					{...register('currentPassword')}
					label='Текущий пароль'
					type='password'
					autoComplete='current-password'
					placeholder='Введите текущий пароль'
					error={!!errors.currentPassword}
					supportText={errors.currentPassword?.message}
					disabled={isSubmitting}
				/>

				<Input
					{...register('newPassword')}
					label='Новый пароль'
					type='password'
					autoComplete='new-password'
					placeholder='Введите новый пароль'
					error={!!errors.newPassword}
					supportText={errors.newPassword?.message}
					disabled={isSubmitting}
				/>

				<Input
					{...register('confirmPassword')}
					label='Подтверждение нового пароля'
					type='password'
					autoComplete='new-password'
					placeholder='Повторите новый пароль'
					error={!!errors.confirmPassword}
					supportText={errors.confirmPassword?.message}
					disabled={isSubmitting}
				/>

				{errors.root?.server?.message && (
					<p role='alert' className='supporting text-color_system_red'>
						{errors.root.server.message}
					</p>
				)}

				{success && (
					<p role='status' className='supporting text-color_text_primary'>
						Пароль успешно изменён.
					</p>
				)}

				<Button type='submit' disabled={isSubmitting}>
					{isSubmitting ? 'Сохранение...' : 'Изменить пароль'}
				</Button>
			</form>
		</FormSection>
	)
}
