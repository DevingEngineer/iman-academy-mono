'use client'

import { cn } from '@/src/lib/cn'
import type { ComponentPropsWithRef } from 'react'
import { FormField, type FormFieldProps } from './FormField'
import {
	formControlBaseStyles,
	formControlValidationStyles,
} from './form-control.styles'

type InputProps = ComponentPropsWithRef<'input'> &
	Pick<FormFieldProps, 'label' | 'error' | 'supportText'>

export const Input = ({
	id,
	label,
	error,
	supportText,
	className,
	'aria-describedby': ariaDescribedBy,
	'aria-invalid': ariaInvalid,
	...restProps
}: InputProps) => {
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
				<input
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
