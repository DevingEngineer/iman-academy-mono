'use client'

import { ImageUpload } from '@/src/components/file-upload/ImageUpload'
import { Button } from '@/src/components/ui/Button'
import { FormSection } from '@/src/components/ui/FormSection'
import { PageHeader } from '@/src/components/ui/PageHeader'
import type { SelectOption } from '@/src/components/ui/Select'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'
import {
	courseCreateSchema,
	type CourseCreateFormValues,
	type CourseCreateValidatedValues,
} from '../../schemas/course-create.schema'
import { CourseBasicFields } from '../course-fields/CourseBasicFields'
import { CourseParametersFields } from '../course-fields/CourseParametersFields'
import { CoursePricingFields } from '../course-fields/CoursePricingFields'

const MOCK_INSTRUCTOR_OPTIONS: readonly SelectOption[] = [
	{
		value: 'demo-teacher-1',
		label: 'Преподаватель №1',
	},
	{
		value: 'demo-teacher-2',
		label: 'Преподаватель №2',
	},
	{
		value: 'demo-teacher-3',
		label: 'Преподаватель №3',
	},
]

const DEFAULT_VALUES: CourseCreateFormValues = {
	title: '',
	shortDescription: '',
	description: '',
	cover: null,
	trailerUrl: '',
	parameters: {
		instructorId: '',
		category: '',
		language: 'ru',
		level: 'beginner',
		certificate: 'none',
		format: 'recorded',
	},
	pricing: {
		type: 'free',
		price: '',
	},
}

export const CourseCreate = () => {
	const router = useRouter()

	const {
		register,
		control,
		handleSubmit,
		formState: { errors, isSubmitting, isSubmitSuccessful },
	} = useForm<CourseCreateFormValues, unknown, CourseCreateValidatedValues>({
		resolver: zodResolver(courseCreateSchema),
		defaultValues: DEFAULT_VALUES,
		mode: 'onSubmit',
		reValidateMode: 'onChange',
	})

	const onSubmit = () => {
		// Course persistence is handled by the fullstack integration.
	}

	return (
		<div className='mx-auto w-full max-w-5xl space-y-5 pb-10'>
			<nav
				aria-label='Хлебные крошки'
				className='supporting flex items-center gap-2 text-color_text_secondary'
			>
				<Link
					href='/courses'
					className='transition-colors hover:text-color_brand_primary'
				>
					Курсы
				</Link>

				<span aria-hidden='true'>/</span>

				<span aria-current='page' className='text-color_text_primary'>
					Создание курса
				</span>
			</nav>

			<PageHeader
				title='Создать курс'
				description='Заполните информацию о курсе. Программу и тесты можно добавить после создания.'
			/>

			<form
				noValidate
				onSubmit={handleSubmit(onSubmit)}
				className='space-y-5'
			>
				<FormSection title='Основная информация'>
					<CourseBasicFields
						titleField={{
							...register('title'),
							error: Boolean(errors.title),
							supportText: errors.title?.message,
						}}
						shortDescriptionField={{
							...register('shortDescription'),
							error: Boolean(errors.shortDescription),
							supportText: errors.shortDescription?.message,
						}}
						descriptionField={{
							...register('description'),
							error: Boolean(errors.description),
							supportText: errors.description?.message,
						}}
						trailerUrlField={{
							...register('trailerUrl'),
							error: Boolean(errors.trailerUrl),
							supportText: errors.trailerUrl?.message,
						}}
						coverField={
							<Controller
								name='cover'
								control={control}
								render={({ field, fieldState }) => (
									<div className='min-w-0 space-y-2'>
										<ImageUpload
											label='Обложка курса'
											value={field.value}
											onChange={field.onChange}
											aspectRatio='landscape'
											maxSizeMB={10}
										/>

										{fieldState.error?.message && (
											<p
												role='alert'
												className='caption text-color_system_red'
											>
												{fieldState.error.message}
											</p>
										)}
									</div>
								)}
							/>
						}
					/>
				</FormSection>

				<FormSection title='Параметры курса'>
					<Controller
						name='parameters'
						control={control}
						render={({ field }) => (
							<CourseParametersFields
								value={field.value}
								onChange={field.onChange}
								instructorOptions={MOCK_INSTRUCTOR_OPTIONS}
								categoryError={errors.parameters?.category?.message}
							/>
						)}
					/>
				</FormSection>

				<FormSection title='Стоимость и доступ'>
					<Controller
						name='pricing'
						control={control}
						render={({ field }) => (
							<CoursePricingFields
								value={field.value}
								onChange={field.onChange}
								priceError={errors.pricing?.price?.message}
							/>
						)}
					/>
				</FormSection>

				<div className='flex items-start gap-3 rounded-lg border border-color_border_light bg-color_bg_white p-4'>
					<svg
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.7'
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
						className='mt-0.5 h-5 w-5 shrink-0 text-color_brand_primary'
					>
						<circle cx='12' cy='12' r='9' />
						<path d='M12 11v5' />
						<path d='M12 8h.01' />
					</svg>

					<p className='supporting text-color_text_secondary'>
						Курс будет создан как черновик. Добавить программу, тесты и
						опубликовать курс можно после создания.
					</p>
				</div>

				{isSubmitSuccessful && (
					<div
						role='status'
						className='rounded-lg border border-color_border_light bg-color_bg_white p-4'
					>
						<p className='supporting text-color_brand_primary'>
							Форма успешно прошла валидацию. Сохранение курса пока не
							подключено.
						</p>
					</div>
				)}

				<div className='flex flex-wrap items-center justify-end gap-3'>
					<Button
						type='button'
						variant='outlined'
						onClick={() => router.push('/courses')}
						disabled={isSubmitting}
					>
						Отмена
					</Button>

					<Button type='submit' disabled={isSubmitting}>
						Создать курс
					</Button>
				</div>
			</form>
		</div>
	)
}
