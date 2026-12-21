'use client'

import { cn } from '@/src/lib/cn'
import type { ComponentPropsWithRef } from 'react'
import { FormField, type FormFieldProps } from './FormField'
import { formControlValidationStyles } from './form-control.styles'

export type SelectOption = {
	value: string
	label: string
	disabled?: boolean
}

type SelectProps = ComponentPropsWithRef<'select'> &
	Pick<FormFieldProps, 'label' | 'error' | 'supportText'> & {
		options: readonly SelectOption[]
		placeholder?: string
	}

export const Select = ({
	id,
	label,
	options,
	placeholder,
	error,
	supportText,
	className,
	'aria-describedby': ariaDescribedBy,
	'aria-invalid': ariaInvalid,
	...restProps
}: SelectProps) => {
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
				<div className='relative my-[2px]'>
					<select
						{...restProps}
						{...fieldProps}
						className={cn(
							'w-full appearance-none rounded-lg border border-color_border_light bg-transparent py-[10px] pl-[15px] pr-10 text-color_text_primary',
							'cursor-pointer disabled:cursor-not-allowed disabled:opacity-50',
							formControlValidationStyles[error ? 'error' : 'default'],
							className
						)}
					>
						{placeholder && (
							<option value='' disabled>
								{placeholder}
							</option>
						)}

						{options.map((option) => (
							<option
								key={option.value}
								value={option.value}
								disabled={option.disabled}
							>
								{option.label}
							</option>
						))}
					</select>

					<svg
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.7'
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
						className='pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-color_text_secondary'
					>
						<path d='m6 9 6 6 6-6' />
					</svg>
				</div>
			)}
		</FormField>
	)
}
