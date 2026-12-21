'use client'

import { cn } from '@/src/lib/cn'
import type { AriaAttributes, ReactNode } from 'react'
import { useId } from 'react'

type FormFieldControlProps = Pick<
	AriaAttributes,
	'aria-describedby' | 'aria-invalid'
> & {
	id: string
}

export type FormFieldProps = Pick<
	AriaAttributes,
	'aria-describedby' | 'aria-invalid'
> & {
	id?: string
	label?: string
	error?: boolean
	supportText?: string
	className?: string
}

type FormFieldComponentProps = FormFieldProps & {
	children: (props: FormFieldControlProps) => ReactNode
}

export const FormField = ({
	id,
	label,
	error,
	supportText,
	className,
	'aria-describedby': ariaDescribedBy,
	'aria-invalid': ariaInvalid,
	children,
}: FormFieldComponentProps) => {
	const generatedId = useId()
	const fieldId = id ?? generatedId
	const supportId = `${fieldId}-support`

	const describedBy =
		[ariaDescribedBy, supportText ? supportId : undefined]
			.filter(Boolean)
			.join(' ') || undefined

	return (
		<div className={cn('flex min-w-0 flex-col', className)}>
			{label && (
				<label htmlFor={fieldId} className='font-medium leading-[138%]'>
					{label}
				</label>
			)}

			{children({
				id: fieldId,
				'aria-invalid': error ? true : ariaInvalid,
				'aria-describedby': describedBy,
			})}

			{supportText && (
				<span
					id={supportId}
					className={cn(
						'text-sm leading-[138%]',
						error && 'text-color_system_red'
					)}
				>
					{supportText}
				</span>
			)}
		</div>
	)
}
