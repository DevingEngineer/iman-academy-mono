'use client'

import { ImageUpload } from '@/src/components/file-upload/ImageUpload'
import { Button } from '@/src/components/ui/Button'
import { FormSection } from '@/src/components/ui/FormSection'
import { Input } from '@/src/components/ui/Input'
import { useUnsavedChangesGuard } from '@/src/hooks/useUnsavedChangesGuard'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm, useWatch } from 'react-hook-form'
import {
	bannerSchema,
	type BannerFormValues,
	type BannerValidatedValues,
} from '../../schemas/banner.schema'
import type { BannerStatus } from '../../types/banner.types'

const DEFAULT_VALUES: BannerFormValues = {
	title: '',
	image: null,
	linkUrl: '',
	status: 'draft',
}

type BannerFormProps = {
	initialValues?: BannerFormValues
	onSubmit: (values: BannerValidatedValues) => void | Promise<void>
	onCancel: () => void
}

export const BannerForm = ({
	initialValues = DEFAULT_VALUES,
	onSubmit,
	onCancel,
}: BannerFormProps) => {
	const {
		register,
		control,
		handleSubmit,
		setValue,
		formState: { errors, isSubmitting, isDirty },
	} = useForm<BannerFormValues, unknown, BannerValidatedValues>({
		resolver: zodResolver(bannerSchema),
		defaultValues: initialValues,
		mode: 'onSubmit',
		reValidateMode: 'onChange',
	})

	const image = useWatch({
		control,
		name: 'image',
	})

	const isImageDirty = image !== initialValues.image

	const { canNavigate } = useUnsavedChangesGuard({
		isDirty: isDirty || isImageDirty,
		isSaving: isSubmitting,
	})

	const handleCancel = () => {
		if (!canNavigate()) return

		onCancel()
	}

	const submitWithStatus = (status: BannerStatus) => {
		setValue('status', status)

		void handleSubmit(onSubmit)()
	}

	return (
		<form
			noValidate
			onSubmit={(event) => {
				event.preventDefault()
				submitWithStatus(initialValues.status)
			}}
			className='space-y-5'
		>
			<FormSection title='Основная информация'>
				<div className='grid grid-cols-2 items-start gap-6 w1024:grid-cols-1'>
					<Controller
						name='image'
						control={control}
						render={({ field, fieldState }) => (
							<div className='min-w-0 space-y-2'>
								<ImageUpload
									allowExisting
									label='Изображение баннера'
									value={field.value}
									onChange={field.onChange}
									aspectRatio='landscape'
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

					<div className='min-w-0 space-y-5'>
						<Input
							{...register('title')}
							label='Название'
							placeholder='Введите название баннера'
							error={Boolean(errors.title)}
							supportText={
								errors.title?.message ??
								'Для идентификации баннера в админке'
							}
							disabled={isSubmitting}
							required
						/>

						<Input
							{...register('linkUrl')}
							label='Ссылка'
							type='url'
							placeholder='https://...'
							error={Boolean(errors.linkUrl)}
							supportText={
								errors.linkUrl?.message ??
								'Необязательная ссылка при нажатии на баннер'
							}
							disabled={isSubmitting}
						/>
					</div>
				</div>
			</FormSection>

			<div className='flex flex-wrap items-center justify-end gap-3'>
				<Button
					type='button'
					variant='outlined'
					onClick={handleCancel}
					disabled={isSubmitting}
				>
					Отмена
				</Button>

				{initialValues.status === 'draft' ? (
					<>
						<Button
							type='submit'
							variant='outlined'
							disabled={isSubmitting}
						>
							Сохранить черновик
						</Button>

						<Button
							type='button'
							onClick={() => submitWithStatus('active')}
							disabled={isSubmitting}
						>
							Опубликовать
						</Button>
					</>
				) : (
					<Button type='submit' disabled={isSubmitting}>
						Сохранить изменения
					</Button>
				)}
			</div>
		</form>
	)
}
