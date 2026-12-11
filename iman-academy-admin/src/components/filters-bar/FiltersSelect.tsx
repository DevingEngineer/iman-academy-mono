'use client'

import { FilterIcon } from '@/src/components/icons/FilterIcon'
import { cn } from '@/src/lib/cn'

type FilterOption = {
	value: string
	label: string
}

type FiltersSelectProps = {
	label: string
	value?: string
	options?: readonly FilterOption[]
	onChange?: (value: string) => void
	onClick?: () => void
	disabled?: boolean
	className?: string
}

const baseStyles =
	'relative flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg border border-color_border_light bg-color_bg_white px-4 text-sm text-color_text_primary transition-colors hover:border-color_border_default focus-visible:ring-2 focus-visible:ring-color_brand_primary focus-within:ring-2 focus-within:ring-color_brand_primary'

const disabledStyles = 'cursor-not-allowed opacity-50'

export const FiltersSelect = ({
	label,
	value,
	options,
	onChange,
	onClick,
	disabled = false,
	className,
}: FiltersSelectProps) => {
	const selectedOption = options?.find((option) => option.value === value)

	const isActive = Boolean(value && value !== 'all')

	const isSelect = options !== undefined

	const isDisabled =
		disabled || (isSelect && (!onChange || options.length === 0))

	const styles = cn(
		baseStyles,
		isActive && 'border-color_brand_primary',
		isDisabled ? disabledStyles : 'cursor-pointer',
		className
	)

	if (isSelect) {
		return (
			<div className={styles}>
				<FilterIcon aria-hidden='true' className='shrink-0' />

				<span className='min-w-0 truncate'>
					{isActive && selectedOption ? selectedOption.label : label}
				</span>

				<select
					aria-label={label}
					value={value ?? 'all'}
					disabled={isDisabled}
					onChange={(event) => onChange?.(event.target.value)}
					className='absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed'
				>
					<option value='all'>{label}</option>

					{options
						.filter((option) => option.value !== 'all')
						.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
				</select>
			</div>
		)
	}

	return (
		<button
			type='button'
			onClick={onClick}
			disabled={isDisabled}
			className={styles}
		>
			<FilterIcon aria-hidden='true' className='shrink-0' />

			<span className='min-w-0 truncate'>{label}</span>
		</button>
	)
}
