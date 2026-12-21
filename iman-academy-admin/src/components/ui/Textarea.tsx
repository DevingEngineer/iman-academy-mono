'use client'

import { cn } from '@/src/lib/cn'
import type { ComponentPropsWithRef } from 'react'
import { FormField, type FormFieldProps } from './FormField'
import {
	formControlBaseStyles,
	formControlValidationStyles,
} from './form-control.styles'

type TextareaProps = ComponentPropsWithRef<'textarea'> &
	Pick<FormFieldProps, 'label' | 'error' | 'supportText'>

export const Textarea = ({
	id,
	label,
	error,
	supportText,
	className,
	'aria-describedby': ariaDescribedBy,
	'aria-invalid': ariaInvalid,
	...restProps
}: TextareaProps) => {
	return (
		<FormField
			id={id}
			label={label}
			error={error}
			supportText={supportText}
			aria-describedby={ariaDescribedBy}
			aria-invalid={ariaInvalid}
		>
			{(fieldProps) => (
				<textarea
					{...restProps}
					{...fieldProps}
					className={cn(
						formControlBaseStyles,
						formControlValidationStyles[error ? 'error' : 'default'],
						className
					)}
				/>
			)}
		</FormField>
	)
}
