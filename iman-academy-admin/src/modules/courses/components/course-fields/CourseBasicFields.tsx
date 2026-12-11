import { Input } from '@/src/components/ui/Input'
import { Textarea } from '@/src/components/ui/Textarea'
import type { ComponentProps, ReactNode } from 'react'

type InputFieldProps = Pick<
	ComponentProps<typeof Input>,
	'name' | 'ref' | 'onChange' | 'onBlur' | 'error' | 'supportText'
>

type TextareaFieldProps = Pick<
	ComponentProps<typeof Textarea>,
	'name' | 'ref' | 'onChange' | 'onBlur' | 'error' | 'supportText'
>

type CourseBasicFieldsProps = {
	titleField: InputFieldProps
	shortDescriptionField: InputFieldProps
	descriptionField: TextareaFieldProps
	trailerUrlField: InputFieldProps
	coverField: ReactNode
	disabled?: boolean
}

export const CourseBasicFields = ({
	titleField,
	shortDescriptionField,
	descriptionField,
	trailerUrlField,
	coverField,
	disabled = false,
}: CourseBasicFieldsProps) => {
	return (
		<>
			<Input
				id='course-title'
				label='Название курса *'
				placeholder='Например: Основы акыды'
				required
				disabled={disabled}
				{...titleField}
			/>

			<Input
				id='course-short-description'
				label='Краткое описание'
				placeholder='1–2 предложения о курсе'
				disabled={disabled}
				{...shortDescriptionField}
			/>

			<Textarea
				id='course-description'
				label='Полное описание'
				placeholder='Расскажите, о чём курс и чему научится ученик'
				rows={5}
				className='resize-y'
				disabled={disabled}
				{...descriptionField}
			/>

			<div className='grid grid-cols-2 items-start gap-5 w650:grid-cols-1'>
				{coverField}

				<Input
					id='course-trailer-url'
					type='url'
					label='Ссылка на трейлер'
					placeholder='https://...'
					disabled={disabled}
					{...trailerUrlField}
					supportText={
						trailerUrlField.supportText ??
						'Необязательная ссылка на ознакомительное видео курса.'
					}
				/>
			</div>
		</>
	)
}
