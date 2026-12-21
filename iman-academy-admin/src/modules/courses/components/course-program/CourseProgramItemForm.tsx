'use client'

import { Button } from '@/src/components/ui/Button'
import { Input } from '@/src/components/ui/Input'
import { Textarea } from '@/src/components/ui/Textarea'
import { zodResolver } from '@hookform/resolvers/zod'
import { useId } from 'react'
import { useForm } from 'react-hook-form'
import {
	courseProgramItemSchema,
	type CourseProgramItemFormValues,
	type CourseProgramItemValidatedValues,
} from '../../schemas/course-program.schema'

type CourseProgramItemFormProps = {
	entity: 'module' | 'lesson'
	mode: 'create' | 'edit'
	initialValues?: CourseProgramItemFormValues
	onSubmit?: (values: CourseProgramItemValidatedValues) => void | Promise<void>
	onCancel: () => void
}

const DEFAULT_VALUES: CourseProgramItemFormValues = {
	title: '',
	description: '',
}

const ENTITY_CONFIG = {
	module: {
		titleLabel: 'Название модуля *',
		titlePlaceholder: 'Например: Столпы имана',
		createLabel: 'Создать модуль',
	},
	lesson: {
		titleLabel: 'Название урока *',
		titlePlaceholder: 'Например: Что такое акыда?',
		createLabel: 'Создать урок',
	},
} as const

export const CourseProgramItemForm = ({
	entity,
	mode,
	initialValues = DEFAULT_VALUES,
	onSubmit,
	onCancel,
}: CourseProgramItemFormProps) => {
	const titleId = useId()
	const descriptionId = useId()

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting, isDirty },
	} = useForm<
		CourseProgramItemFormValues,
		unknown,
		CourseProgramItemValidatedValues
	>({
		resolver: zodResolver(courseProgramItemSchema),
		defaultValues: initialValues,
		mode: 'onSubmit',
		reValidateMode: 'onChange',
	})

	const config = ENTITY_CONFIG[entity]

	const isEdit = mode === 'edit'

	const submitLabel = isEdit ? 'Сохранить изменения' : config.createLabel

	const handleFormSubmit = async (
		values: CourseProgramItemValidatedValues
	) => {
		if (!onSubmit) return

		await onSubmit(values)
	}

	return (
		<form
			noValidate
			onSubmit={handleSubmit(handleFormSubmit)}
			className='min-w-0 space-y-5'
		>
			<Input
				id={titleId}
				label={config.titleLabel}
				placeholder={config.titlePlaceholder}
				required
				disabled={isSubmitting}
				error={Boolean(errors.title)}
				supportText={errors.title?.message}
				{...register('title')}
			/>

			<Textarea
				id={descriptionId}
				label='Описание'
				placeholder='Необязательное описание'
				rows={4}
				disabled={isSubmitting}
				error={Boolean(errors.description)}
				supportText={errors.description?.message}
				className='resize-y'
				{...register('description')}
			/>

			<div className='flex flex-wrap justify-end gap-3'>
				<Button
					type='button'
					variant='outlined'
					onClick={onCancel}
					disabled={isSubmitting}
					className='w650:flex-1'
				>
					Отмена
				</Button>

				<Button
					type='submit'
					disabled={!onSubmit || isSubmitting || (isEdit && !isDirty)}
					className='w650:flex-1'
				>
					{isSubmitting ? 'Сохранение...' : submitLabel}
				</Button>
			</div>
		</form>
	)
}
