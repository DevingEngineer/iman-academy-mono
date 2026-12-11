'use client'

import { cn } from '@/src/lib/cn'
import type { InputHTMLAttributes } from 'react'
import { useEffect, useRef } from 'react'

type CheckboxProps = Omit<
	InputHTMLAttributes<HTMLInputElement>,
	| 'type'
	| 'checked'
	| 'defaultChecked'
	| 'onChange'
	| 'aria-label'
	| 'aria-checked'
	| 'size'
> & {
	checked: boolean
	onChange: (checked: boolean) => void
	ariaLabel: string
	indeterminate?: boolean
}

export const Checkbox = ({
	checked,
	onChange,
	ariaLabel,
	indeterminate = false,
	className,
	disabled = false,
	...props
}: CheckboxProps) => {
	const inputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		if (inputRef.current) {
			inputRef.current.indeterminate = indeterminate
		}
	}, [indeterminate, checked])

	return (
		<input
			{...props}
			ref={inputRef}
			type='checkbox'
			checked={checked}
			disabled={disabled}
			aria-label={ariaLabel}
			aria-checked={indeterminate ? 'mixed' : checked}
			onChange={(event) => onChange(event.target.checked)}
			className={cn(
				'h-5 w-5 shrink-0 cursor-pointer rounded accent-color_brand_primary focus-visible:ring-2 focus-visible:ring-color_brand_primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
				className
			)}
		/>
	)
}
