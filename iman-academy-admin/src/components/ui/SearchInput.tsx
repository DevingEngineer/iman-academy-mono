'use client'

import { cn } from '@/src/lib/cn'
import { SearchIcon } from '../icons/SearchIcon'
import { XIcon } from '../icons/XIcon'

type SearchInputProps = {
	value?: string
	className?: string
	placeholder?: string
	ariaLabel?: string
	disabled?: boolean
	onChange?: (value: string) => void
}

export const SearchInput = ({
	value = '',
	className,
	placeholder = 'Search...',
	ariaLabel = 'Поиск',
	disabled = false,
	onChange,
}: SearchInputProps) => {
	return (
		<div
			className={cn(
				'flex h-9 w-[293px] min-w-0 max-w-full items-center gap-2 rounded-lg border border-color_border_light bg-color_bg_white px-3 transition-colors',
				'focus-within:border-color_brand_primary',
				disabled && 'cursor-not-allowed opacity-50',
				className
			)}
		>
			<SearchIcon
				aria-hidden='true'
				className='h-5 w-5 shrink-0 text-color_text_secondary'
			/>

			<input
				type='text'
				value={value}
				disabled={disabled}
				aria-label={ariaLabel}
				placeholder={placeholder}
				onChange={(event) => onChange?.(event.target.value)}
				className='h-full min-w-0 flex-1 bg-transparent text-sm leading-[150%] text-color_text_primary outline-none placeholder:text-color_text_secondary disabled:cursor-not-allowed'
			/>

			{value && onChange && (
				<button
					type='button'
					disabled={disabled}
					aria-label='Очистить поиск'
					onClick={() => onChange('')}
					className='flex h-6 w-6 shrink-0 items-center justify-center rounded text-color_text_secondary transition-colors enabled:hover:bg-color_bg_gray focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-not-allowed'
				>
					<XIcon aria-hidden='true' />
				</button>
			)}
		</div>
	)
}
