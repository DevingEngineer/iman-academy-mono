'use client'

import { ImageUpload } from '@/src/components/file-upload/ImageUpload'
import { FormSection } from '@/src/components/ui/FormSection'
import type { SelectOption } from '@/src/components/ui/Select'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { mapCourseToEditFormValues } from '../../mappers/course-form.mapper'
import { useCourseContext } from '../../providers/course-provider'
import {
	courseEditSchema,
	type CourseEditFormValues,
	type CourseEditValidatedValues,
} from '../../schemas/course-edit.schema'
import type { Course } from '../../types/course-types'
import { CourseBasicFields } from '../course-fields/CourseBasicFields'
import { CourseParametersFields } from '../course-fields/CourseParametersFields'
import { CoursePricingFields } from '../course-fields/CoursePricingFields'
import { CourseManagement } from './CourseManagement'
import { CourseSettingsActions } from './CourseSettingsActions'

type CourseSettingsFormProps = {
	course: Course
	instructorOptions: readonly SelectOption[]
}

const CourseSettingsForm = ({
	course,
	instructorOptions,
}: CourseSettingsFormProps) => {
	const {
		register,
		control,
		handleSubmit,
		reset,
		formState: {
			errors,
			isDirty,
			dirtyFields,
			isSubmitting,
			isSubmitSuccessful,
		},
	} = useForm<CourseEditFormValues, unknown, CourseEditValidatedValues>({
		resolver: zodResolver(courseEditSchema),
		defaultValues: mapCourseToEditFormValues(course),
		mode: 'onSubmit',
		reValidateMode: 'onChange',
	})

	const hasCoverChanges = Boolean(dirtyFields.cover)
	const hasUnsavedChanges = isDirty || hasCoverChanges

	const onSubmit = () => {
		// Course updates are handled by the fullstack integration.
	}

	const handleReset = () => {
		reset()
	}

	return (
		<form noValidate onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
			<FormSection title='Основная информация'>
				<CourseBasicFields
					disabled={isSubmitting}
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
										allowExisting
										label='Обложка курса'
										value={field.value}
										onChange={field.onChange}
										aspectRatio='landscape'
										maxSizeMB={10}
										disabled={isSubmitting}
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
							instructorOptions={instructorOptions}
							categoryError={errors.parameters?.category?.message}
							disabled={isSubmitting}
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
							disabled={isSubmitting}
						/>
					)}
				/>
			</FormSection>

			{isSubmitSuccessful && (
				<div
					role='status'
					className='rounded-lg border border-color_border_light bg-color_bg_white p-4'
				>
					<p className='supporting text-color_text_secondary'>
						Форма прошла валидацию. Сохранение изменений на сервере пока
						не подключено.
					</p>
				</div>
			)}

			<CourseSettingsActions
				hasUnsavedChanges={hasUnsavedChanges}
				isSubmitting={isSubmitting}
				onReset={handleReset}
			/>
		</form>
	)
}

export const CourseSettings = () => {
	const { course, loading, error } = useCourseContext()

	if (loading && !course) {
		return (
			<div
				role='status'
				className='rounded-lg border border-color_border_light bg-color_bg_white p-8 text-center'
			>
				<p className='supporting text-color_text_secondary'>
					Загрузка настроек курса...
				</p>
			</div>
		)
	}

	if (!course) {
		return (
			<div
				role='alert'
				className='space-y-2 rounded-lg border border-color_border_light bg-color_bg_white p-8 text-center'
			>
				<h2 className='body-medium text-color_text_primary'>
					{error
						? 'Не удалось загрузить настройки курса'
						: 'Курс не найден'}
				</h2>

				<p className='supporting text-color_text_secondary'>
					Информация о курсе недоступна.
				</p>
			</div>
		)
	}

	return (
		<div className='min-w-0 space-y-5'>
			<CourseSettingsForm
				key={course.id}
				course={course}
				instructorOptions={[]}
			/>

			<CourseManagement status={course.status} />
		</div>
	)
}
