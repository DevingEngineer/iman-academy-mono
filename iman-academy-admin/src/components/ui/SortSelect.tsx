'use client'

import { cn } from '@/src/lib/cn'

export type SortOption<T extends string> = {
	value: T
	label: string
}

type SortSelectProps<T extends string> = {
	value: T
	options: readonly SortOption<T>[]
	onChange: (value: T) => void
	ariaLabel?: string
	disabled?: boolean
	className?: string
}

export const SortSelect = <T extends string>({
	value,
	options,
	onChange,
	ariaLabel = 'Сортировка',
	disabled = false,
	className,
}: SortSelectProps<T>) => {
	const isDisabled = disabled || options.length === 0

	const handleChange = (nextValue: string) => {
		const option = options.find((item) => item.value === nextValue)

		if (option) {
			onChange(option.value)
		}
	}

	return (
		<select
			aria-label={ariaLabel}
			value={value}
			disabled={isDisabled}
			onChange={(event) => handleChange(event.target.value)}
			className={cn(
				'button-md h-8 max-w-full cursor-pointer rounded border border-color_brand_primary bg-color_bg_white px-3 text-color_text_primary transition-colors enabled:hover:bg-color_brand_primary/5 focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-not-allowed disabled:opacity-50',
				className
			)}
		>
			{options.map((option) => (
				<option key={option.value} value={option.value}>
					{option.label}
				</option>
			))}
		</select>
	)
}
