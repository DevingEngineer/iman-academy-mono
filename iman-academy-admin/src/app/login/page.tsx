'use client'

import { isAxiosError } from 'axios'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { type FormEvent, useRef, useState } from 'react'
import { login } from '../../auth'
import { Button } from '../../components/ui/Button'

const LOGIN_INPUT_STYLES =
	'w-full h-[44px] px-4 rounded-lg border border-[#ADADAD] bg-color_bg_white text-color_text_primary text-sm placeholder:text-[#ADADAD] focus:outline-none focus:border-color_text_primary transition-colors'

const LOGIN_LABEL_STYLES = 'block text-xs text-color_text_primary mb-1.5'

export default function LoginPage() {
	const router = useRouter()
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState<string | null>(null)
	const [isSubmitting, setIsSubmitting] = useState(false)
	const submittingRef = useRef(false)

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault()

		if (submittingRef.current) return

		submittingRef.current = true

		setError(null)
		setIsSubmitting(true)

		try {
			await login({ email, password })

			router.push('/')
		} catch (err: unknown) {
			const status = isAxiosError(err) ? err.response?.status : undefined

			if (status === 400 || status === 401 || status === 403) {
				setError('Не удалось войти. Проверьте данные для входа.')
			} else if (status === 429) {
				setError('Слишком много попыток. Попробуйте позже.')
			} else {
				setError('Не удалось войти в аккаунт. Попробуйте позже.')
			}
		} finally {
			submittingRef.current = false
			setIsSubmitting(false)
		}
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-color_bg_gray px-4'>
			<div className='w-full max-w-[400px] bg-color_bg_white border border-[#ADADAD] rounded-2xl px-8 py-10'>
				<div className='flex justify-center mb-8'>
					<Image
						src='/logo/iman_course_logo.png'
						alt='logo'
						width={148}
						height={36}
					/>
				</div>

				<h1 className='text-[22px] font-semibold text-color_text_primary text-center mb-1'>
					Вход в аккаунт
				</h1>

				<p className='text-sm text-[#ADADAD] text-center mb-7'>
					Введите данные, чтобы продолжить
				</p>

				<form onSubmit={handleSubmit} noValidate>
					<div className='mb-4'>
						<label htmlFor='email' className={LOGIN_LABEL_STYLES}>
							Email
						</label>

						<input
							id='email'
							type='email'
							autoComplete='email'
							required
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder='you@example.com'
							className={LOGIN_INPUT_STYLES}
						/>
					</div>

					<div className='mb-2'>
						<label htmlFor='password' className={LOGIN_LABEL_STYLES}>
							Пароль
						</label>

						<input
							id='password'
							type='password'
							autoComplete='current-password'
							required
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder='••••••••'
							className={LOGIN_INPUT_STYLES}
						/>
					</div>

					<div
						role='alert'
						aria-live='polite'
						className='min-h-[1.25rem] mt-2 mb-1'
					>
						{error && <p className='text-xs text-[#E5484D]'>{error}</p>}
					</div>

					<Button
						type='submit'
						disabled={isSubmitting}
						className='w-full h-[44px] mt-4'
					>
						{isSubmitting ? 'Вход...' : 'Войти'}
					</Button>
				</form>
			</div>
		</div>
	)
}
